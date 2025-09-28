import React, { useEffect } from 'react';
import Sidebar from './Sidebar';
import { Menu } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from './ui/button';
import { useAppStore } from '@/lib/store';
const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const isMobile = useIsMobile();
  const fetchInitialData = useAppStore((state) => state.fetchInitialData);
  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);
  return (
    <div className="flex min-h-screen bg-fit-gray">
      {isMobile ? (
        <header className="fixed top-0 left-0 right-0 z-10 flex items-center justify-between p-4 bg-fit-gray/80 backdrop-blur-sm">
           <h1 className="text-2xl font-display font-bold text-fit-green">FitBharat</h1>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="btn-neumorphic">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-fit-gray p-0 w-64 border-r-0">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <Sidebar />
            </SheetContent>
          </Sheet>
        </header>
      ) : (
        <Sidebar />
      )}
      <main className={`flex-1 transition-all duration-300 ${isMobile ? 'pt-20' : 'ml-64'}`}>
        <div className="p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
export default AppLayout;