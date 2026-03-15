import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SubjectsLessons from "./pages/SubjectsLessons";
import TutorHelper from "./pages/TutorHelper";
import LandingPage from "./pages/LandingPage";
import { motion, AnimatePresence } from 'motion/react';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/landing" component={LandingPage} />
      <Route path="/tutor" component={TutorHelper} />
      <Route path="/" component={SubjectsLessons} />
      <Route path="/questions">
        <div className="p-8 text-center font-serif italic text-gray-400">Question Bank Coming Soon...</div>
      </Route>
      <Route path="/dashboard">
        <div className="p-8 text-center font-serif italic text-gray-400">Dashboard Coming Soon...</div>
      </Route>
      <Route path="/community">
        <div className="p-8 text-center font-serif italic text-gray-400">Community Coming Soon...</div>
      </Route>
      <Route path="/profile">
        <div className="p-8 text-center font-serif italic text-gray-400">Profile Coming Soon...</div>
      </Route>
      <Route>
        <div className="p-8 text-center font-serif italic text-gray-400">404 - Page Not Found</div>
      </Route>
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter>
        <div className="min-h-screen bg-[#F8F9FA] text-[#141414] font-sans selection:bg-[#141414] selection:text-white">
          <AnimatePresence mode="wait">
            <Router />
          </AnimatePresence>
          
          {/* Footer Branding */}
          <footer className="fixed bottom-6 left-6 z-50 pointer-events-none hidden lg:block">
            <div className="flex items-center gap-3 opacity-20">
              <div className="w-8 h-px bg-[#141414]" />
              <span className="text-[10px] font-mono uppercase tracking-widest">Nile AI Systems</span>
            </div>
          </footer>
        </div>
      </WouterRouter>
    </QueryClientProvider>
  );
}
