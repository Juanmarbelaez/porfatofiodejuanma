import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "@/components/Navbar";
import HomePage from "./pages/HomePage";
import PerfilPage from "./pages/PerfilPage";
import ExperienciasPage from "./pages/ExperienciasPage";
import ExperienciaDetallePage from "./pages/ExperienciaDetallePage";
import EvidenciasPage from "./pages/EvidenciasPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/perfil" element={<PerfilPage />} />
          <Route path="/experiencias" element={<ExperienciasPage />} />
          <Route path="/experiencias/:id" element={<ExperienciaDetallePage />} />
          <Route path="/evidencias" element={<EvidenciasPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
