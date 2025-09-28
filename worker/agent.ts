import { Agent } from 'agents';
import type { Env } from './core-utils';
import type { ChatState, UserProfile, MealPlan, WorkoutPlan, ProgressEntry } from './types';
import { ChatHandler } from './chat';
import { API_RESPONSES } from './config';
import { createMessage, createStreamResponse, createEncoder } from './utils';
import { mockMealPlan, mockWorkoutPlan } from './mock-data';
// Utility to safely parse JSON, even if it's wrapped in markdown
function safeJsonParse<T>(jsonString: string): T | null {
  try {
    // First, try to parse it directly
    return JSON.parse(jsonString) as T;
  } catch (e) {
    // If it fails, try to extract it from a markdown code block
    const match = jsonString.match(/```json\s*([\s\S]*?)\s*```/);
    if (match && match[1]) {
      try {
        return JSON.parse(match[1]) as T;
      } catch (e2) {
        console.error("Failed to parse extracted JSON:", e2);
        return null;
      }
    }
    console.error("Failed to parse JSON and no markdown block found:", e);
    return null;
  }
}
/**
 * ChatAgent - Main agent class using Cloudflare Agents SDK
 *
 * This class extends the Agents SDK Agent class and handles all chat operations.
 */
export class ChatAgent extends Agent<Env, ChatState> {
  private chatHandler?: ChatHandler;
  // Initial state for new chat sessions
  initialState: ChatState = {
    messages: [],
    sessionId: crypto.randomUUID(),
    isProcessing: false,
    model: 'google-ai-studio/gemini-2.5-flash',
    userProfile: null,
    mealPlan: null,
    workoutPlan: null,
    progress: [],
  };
  /**
   * Initialize chat handler when agent starts
   */
  async onStart(): Promise<void> {
    this.chatHandler = new ChatHandler(
      this.env.CF_AI_BASE_URL ,
      this.env.CF_AI_API_KEY,
      this.state.model
    );
    console.log(`ChatAgent ${this.name} initialized with session ${this.state.sessionId}`);
  }
  /**
   * Handle incoming requests - clean routing with error handling
   */
  async onRequest(request: Request): Promise<Response> {
    try {
      const url = new URL(request.url);
      const method = request.method;
      // Route to appropriate handler
      if (method === 'GET' && url.pathname === '/messages') {
        return this.handleGetMessages();
      }
      if (method === 'POST' && url.pathname === '/chat') {
        return this.handleChatMessage(await request.json());
      }
      if (method === 'DELETE' && url.pathname === '/clear') {
        return this.handleClearMessages();
      }
      if (method === 'POST' && url.pathname === '/model') {
        return this.handleModelUpdate(await request.json());
      }
      if (url.pathname === '/profile') {
        if (method === 'POST') return this.handleSaveProfile(await request.json());
        if (method === 'GET') return this.handleGetProfile();
      }
      if (method === 'POST' && url.pathname === '/diet-plan') {
        return this.handleGenerateDietPlan(await request.json());
      }
      if (method === 'POST' && url.pathname === '/workout-plan') {
        return this.handleGenerateWorkoutPlan();
      }
      if (url.pathname === '/progress') {
        if (method === 'POST') return this.handleSaveProgress(await request.json());
        if (method === 'GET') return this.handleGetProgress();
      }
      if (method === 'GET' && url.pathname === '/latest-plans') {
        return this.handleGetLatestPlans();
      }
      return Response.json({
        success: false,
        error: API_RESPONSES.NOT_FOUND
      }, { status: 404 });
    } catch (error) {
      console.error('Request handling error:', error);
      return Response.json({
        success: false,
        error: API_RESPONSES.INTERNAL_ERROR
      }, { status: 500 });
    }
  }
  private handleGetProfile(): Response {
    return Response.json({ success: true, data: this.state.userProfile });
  }
  private async handleSaveProfile(profile: UserProfile): Promise<Response> {
    this.setState({ ...this.state, userProfile: profile });
    return Response.json({ success: true, data: this.state.userProfile });
  }
  private async handleGenerateDietPlan(body: { budget: number }): Promise<Response> {
    try {
      const { budget } = body;
      if (!this.state.userProfile) {
        return Response.json({ success: false, error: 'User profile not found. Please complete your profile first.' }, { status: 400 });
      }
      if (!budget || budget < 100) {
        return Response.json({ success: false, error: 'Budget must be at least ₹100.' }, { status: 400 });
      }
      const { name, age, gender, weight, height, fitnessGoal, dietaryPreference, dietaryRestrictions, favoriteCuisines } = this.state.userProfile;
      const prompt = `
        Based on the following user profile, generate a detailed one-day Indian meal plan.
        User Profile:
        - Name: ${name}
        - Age: ${age}
        - Gender: ${gender}
        - Weight: ${weight} kg
        - Height: ${height} cm
        - Fitness Goal: ${fitnessGoal}
        - Dietary Preference: ${dietaryPreference}
        - Dietary Restrictions: ${dietaryRestrictions?.join(', ') || 'None'}
        - Favorite Cuisines: ${favoriteCuisines || 'Any Indian'}
        - Daily Budget: ₹${budget}
        Instructions:
        1.  Create a plan with four meals: Breakfast, Lunch, Snacks, and Dinner.
        2.  All meals must be authentic Indian dishes.
        3.  The total cost for the day should be approximately within the ₹${budget} budget.
        4.  For each meal, provide:
            - name: The name of the dish (e.g., "Masala Omelette with Brown Bread").
            - description: A short, appealing description of the meal.
            - calories: Approximate calorie count (as a number).
            - protein: Approximate protein in grams (as a number).
            - price: Estimated cost of the meal in INR (as a number).
            - image: A direct, royalty-free image URL from a service like Unsplash. The image should be relevant to the dish. For example: "https://images.unsplash.com/photo-1604382354936-07c5d9983d34?q=80&w=2070&auto=format&fit=crop".
        5.  Ensure the meal plan is nutritionally balanced and aligns with the user's fitness goal.
        6.  Return the response ONLY as a valid JSON object with the structure: { "breakfast": {...}, "lunch": {...}, "snacks": {...}, "dinner": {...} }. Do not include any other text, markdown, or explanations outside of the JSON object.
      `;
      if (!this.chatHandler) throw new Error('Chat handler not initialized');
      const response = await this.chatHandler.processMessage(prompt, []);
      const planJson = safeJsonParse<MealPlan>(response.content);
      if (!planJson) {
        throw new Error("AI returned invalid JSON format.");
      }
      this.setState({ ...this.state, mealPlan: planJson });
      return Response.json({ success: true, data: planJson, isMock: false });
    } catch (error) {
      console.error("AI Diet Plan Generation Failed. Using fallback mock data.", error);
      this.setState({ ...this.state, mealPlan: mockMealPlan });
      return Response.json({ success: true, data: mockMealPlan, isMock: true });
    }
  }
  private async handleGenerateWorkoutPlan(): Promise<Response> {
    try {
      if (!this.state.userProfile) {
        return Response.json({ success: false, error: 'User profile not found. Please complete your profile first.' }, { status: 400 });
      }
      const { age, gender, weight, fitnessGoal } = this.state.userProfile;
      const prompt = `
        Based on the following user profile, generate a 7-day Indian-style workout plan.
        User Profile:
        - Age: ${age}
        - Gender: ${gender}
        - Weight: ${weight} kg
        - Fitness Goal: ${fitnessGoal}
        Instructions:
        1. Create a plan for 7 days, from "Day 1" to "Day 7". One day should be a rest day.
        2. Focus on Indian-style workouts like Yoga, Surya Namaskar, and bodyweight exercises. Include some basic gym workouts if appropriate for the goal.
        3. For each day, provide:
            - day: The day of the week (e.g., "Day 1", "Day 2").
            - workout: An array of exercise objects. For rest days, this should be an empty array.
            - intensity: The overall intensity for the day ('low', 'medium', or 'high').
        4. For each exercise in the workout array, provide:
            - name: The name of the exercise (e.g., "Surya Namaskar").
            - sets: The number of sets.
            - reps: The number of repetitions or duration (e.g., "10-12 reps", "30 seconds").
            - description: A brief, clear description of how to perform the exercise.
        5. The plan should be progressive and balanced, targeting different muscle groups throughout the week.
        6. Return the response ONLY as a valid JSON array of 7 day-objects. Do not include any other text, markdown, or explanations outside of the JSON array. The structure should be: [ { "day": "Day 1", "workout": [ ... ], "intensity": "..." }, ... ]
      `;
      if (!this.chatHandler) throw new Error('Chat handler not initialized');
      const response = await this.chatHandler.processMessage(prompt, []);
      const planJson = safeJsonParse<WorkoutPlan>(response.content);
      if (!planJson) {
        throw new Error("AI returned invalid JSON format.");
      }
      this.setState({ ...this.state, workoutPlan: planJson });
      return Response.json({ success: true, data: planJson, isMock: false });
    } catch (error) {
      console.error("AI Workout Plan Generation Failed. Using fallback mock data.", error);
      this.setState({ ...this.state, workoutPlan: mockWorkoutPlan });
      return Response.json({ success: true, data: mockWorkoutPlan, isMock: true });
    }
  }
  private handleGetProgress(): Response {
    return Response.json({ success: true, data: this.state.progress });
  }
  private async handleSaveProgress(entry: ProgressEntry): Promise<Response> {
    const newProgress = [...this.state.progress, entry].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    this.setState({ ...this.state, progress: newProgress });
    return Response.json({ success: true, data: this.state.progress });
  }
  private handleGetLatestPlans(): Response {
    return Response.json({
      success: true,
      data: {
        mealPlan: this.state.mealPlan,
        workoutPlan: this.state.workoutPlan,
      },
    });
  }
  private handleGetMessages(): Response {
    return Response.json({
      success: true,
      data: this.state
    });
  }
  private async handleChatMessage(body: { message: string; model?: string; stream?: boolean }): Promise<Response> {
    const { message, model, stream } = body;
    if (!message?.trim()) {
      return Response.json({
        success: false,
        error: API_RESPONSES.MISSING_MESSAGE
      }, { status: 400 });
    }
    if (model && model !== this.state.model) {
      this.setState({ ...this.state, model });
      this.chatHandler?.updateModel(model);
    }
    const userMessage = createMessage('user', message.trim());
    this.setState({
      ...this.state,
      messages: [...this.state.messages, userMessage],
      isProcessing: true
    });
    try {
      if (!this.chatHandler) {
        throw new Error('Chat handler not initialized');
      }
      if (stream) {
        const { readable, writable } = new TransformStream();
        const writer = writable.getWriter();
        const encoder = createEncoder();
        (async () => {
          try {
            this.setState({ ...this.state, streamingMessage: '' });
            const response = await this.chatHandler!.processMessage(
              message,
              this.state.messages,
              (chunk: string) => {
                try {
                  this.setState({
                    ...this.state,
                    streamingMessage: (this.state.streamingMessage || '') + chunk
                  });
                  writer.write(encoder.encode(chunk));
                } catch (writeError) {
                  console.error('Write error:', writeError);
                }
              }
            );
            const assistantMessage = createMessage('assistant', response.content, response.toolCalls);
            this.setState({
              ...this.state,
              messages: [...this.state.messages, assistantMessage],
              isProcessing: false,
              streamingMessage: ''
            });
          } catch (error) {
            console.error('Streaming error:', error);
            try {
              const errorMessage = 'Sorry, I encountered an error processing your request.';
              writer.write(encoder.encode(errorMessage));
              const errorMsg = createMessage('assistant', errorMessage);
              this.setState({
                ...this.state,
                messages: [...this.state.messages, errorMsg],
                isProcessing: false,
                streamingMessage: ''
              });
            } catch (writeError) {
              console.error('Error writing error message:', writeError);
            }
          } finally {
            try {
              writer.close();
            } catch (closeError) {
              console.error('Error closing writer:', closeError);
            }
          }
        })();
        return createStreamResponse(readable);
      }
      const response = await this.chatHandler.processMessage(
        message,
        this.state.messages
      );
      const assistantMessage = createMessage('assistant', response.content, response.toolCalls);
      this.setState({
        ...this.state,
        messages: [...this.state.messages, assistantMessage],
        isProcessing: false
      });
      return Response.json({
        success: true,
        data: this.state
      });
    } catch (error) {
      console.error('Chat processing error:', error);
      this.setState({ ...this.state, isProcessing: false });
      return Response.json({
        success: false,
        error: API_RESPONSES.PROCESSING_ERROR
      }, { status: 500 });
    }
  }
  private handleClearMessages(): Response {
    this.setState({
      ...this.state,
      messages: []
    });
    return Response.json({
      success: true,
      data: this.state
    });
  }
  private handleModelUpdate(body: { model: string }): Response {
    const { model } = body;
    this.setState({ ...this.state, model });
    this.chatHandler?.updateModel(model);
    return Response.json({
      success: true,
      data: this.state
    });
  }
}