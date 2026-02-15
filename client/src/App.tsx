import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MessageSquare, Phone } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

function FloatingContact() {
  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button 
            className="h-14 w-14 bg-gradient-brand text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all animate-bounce"
            aria-label="Contact Options"
          >
            <MessageSquare className="w-6 h-6" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" side="top" className="bg-slate-800 border-slate-700 text-slate-200 w-48 mb-4">
          <DropdownMenuItem asChild className="hover:bg-slate-700 focus:bg-slate-700 cursor-pointer">
            <a href="tel:9873996785" className="flex items-center gap-2 w-full p-2">
              <Phone className="w-4 h-4 text-teal-400" />
              <span>Call Now</span>
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem asChild className="hover:bg-slate-700 focus:bg-slate-700 cursor-pointer">
            <a href="https://wa.me/919873996785" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 w-full p-2">
              <MessageSquare className="w-4 h-4 text-green-400" />
              <span>WhatsApp</span>
            </a>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
        <FloatingContact />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
