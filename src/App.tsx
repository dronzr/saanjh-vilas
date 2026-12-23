import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import PageTransitionLoader from "@/components/hotel/PageTransitionLoader";
import ScrollManager from "@/components/hotel/ScrollManager";
import Index from "./pages/Index.tsx";
import Restaurant from "./pages/Restaurant.tsx";
import Amenities from "./pages/Amenities.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <PageTransitionLoader />
        <ScrollManager />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/amenities" element={<Amenities />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
