import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { FloatingNavbar } from "@/components/layout/FloatingNavbar";
import { useEffect } from "react";
import Index from "./pages/Index";
import ThingsToDo from "./pages/ThingsToDo";
import PlanYourTrip from "./pages/PlanYourTrip";
import Events from "./pages/Events";
import ITHub from "./pages/ITHub";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Component to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <FloatingNavbar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/things-to-do" element={<ThingsToDo />} />
          <Route path="/plan" element={<PlanYourTrip />} />
          <Route path="/events" element={<Events />} />
          <Route path="/it-hub" element={<ITHub />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
