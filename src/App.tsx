import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Start from "./pages/Start";
import Results from "./pages/Results";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
import Admin from "./pages/Admin";
import Disclaimer from "./pages/Disclaimer";
import Terms from "./pages/Terms";
import NavigatorResources from "./pages/NavigatorResources";
import BenefitsEcosystem from "./pages/BenefitsEcosystem";
import SavingsExplained from "./pages/SavingsExplained";
import StateMap from "./pages/StateMap";
import RecognizingCaregiving from "./pages/RecognizingCaregiving";
import StateOfCaregiving from "./pages/StateOfCaregiving";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/start" element={<Start />} />
          <Route path="/start/:step" element={<Start />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/results" element={<Results />} />
          <Route path="/results/:id" element={<Results />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/about/privacy" element={<Privacy />} />
          <Route path="/navigator-resources" element={<NavigatorResources />} />
          <Route path="/benefits-ecosystem" element={<BenefitsEcosystem />} />
          <Route path="/savings-explained" element={<SavingsExplained />} />
          <Route path="/state-map" element={<StateMap />} />
          <Route path="/recognizing-caregiving" element={<RecognizingCaregiving />} />
          <Route path="/state-of-caregiving" element={<StateOfCaregiving />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
