import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Watch from "./pages/Watch";
import Analytics from "./pages/Analytics";
import Trending from "./pages/Trending";
import SearchPage from "./pages/Search";
import Channel from "./pages/Channel";
import WatchLater from "./pages/WatchLater";
import Playlists from "./pages/Playlists";
import History from "./pages/History";
import Subscriptions from "./pages/Subscriptions";
import { FocusModeProvider } from "@/components/focus/FocusModeProvider";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { FocusSessionSummary } from "@/components/focus/FocusSessionSummary";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <HashRouter>
          <FocusModeProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/watch/:id" element={<Watch />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/trending" element={<Trending />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/channel/:name" element={<Channel />} />
              <Route path="/watch-later" element={<WatchLater />} />
              <Route path="/playlists" element={<Playlists />} />
              <Route path="/history" element={<History />} />
              <Route path="/subscriptions" element={<Subscriptions />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            <FocusSessionSummary />
          </FocusModeProvider>
        </HashRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
