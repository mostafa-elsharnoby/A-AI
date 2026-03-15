import { ReactNode } from "react";
import { useLocation } from "wouter";
import { TopNav } from "./TopNav";
import { BottomNav } from "./BottomNav";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

const STANDALONE_ROUTES = ["/landing", "/signup"];

interface LayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  extraHeader?: ReactNode;
  noScroll?: boolean;
}

export function Layout({ children, title, subtitle, extraHeader, noScroll }: LayoutProps) {
  const [location] = useLocation();
  const hideNav = STANDALONE_ROUTES.some((r) => location.startsWith(r));

  return (
    <div className="flex flex-col h-screen w-full bg-[#F8F9FA] overflow-hidden">
      {!hideNav && <TopNav />}
      <main className="flex-1 flex flex-col min-w-0 min-h-0 relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-600/5 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        {title && (
          <header className="flex items-center justify-between px-4 py-3 lg:px-8 lg:py-4 bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-10 shrink-0 transition-all gap-3">
            <div className="min-w-0">
              <motion.h1 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xl lg:text-2xl font-serif italic font-bold text-gray-900 truncate"
              >
                {title}
              </motion.h1>
              {subtitle && (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-xs lg:text-sm mt-0.5 font-medium text-gray-500 truncate"
                >
                  {subtitle}
                </motion.p>
              )}
            </div>
            {extraHeader && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 shrink-0"
              >
                {extraHeader}
              </motion.div>
            )}
          </header>
        )}
        
        <div className={cn("flex-1 min-h-0", !noScroll && "overflow-auto")}>
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={cn("h-full", noScroll ? "flex flex-col" : "p-4 pb-20 lg:p-8 lg:pb-8")}
          >
            {children}
          </motion.div>
        </div>
      </main>
      {!hideNav && <BottomNav />}
    </div>
  );
}
