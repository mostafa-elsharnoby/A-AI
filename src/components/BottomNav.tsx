import { BookOpen, HelpCircle, MessageSquare, BarChart3, Users, User } from "lucide-react";
import { Link, useLocation } from "wouter";
import { cn } from "../lib/utils";

const navItems = [
  { icon: BookOpen, label: "Lessons", path: "/" },
  { icon: HelpCircle, label: "Questions", path: "/questions" },
  { icon: MessageSquare, label: "Tutor", path: "/tutor" },
  { icon: BarChart3, label: "Dashboard", path: "/dashboard" },
  { icon: Users, label: "Community", path: "/community" },
  { icon: User, label: "Profile", path: "/profile" },
];

export function BottomNav() {
  const [location] = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200 shadow-[0_-4px_24px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-around px-1 py-1.5 safe-bottom">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path || (item.path !== "/" && location.startsWith(item.path));
          return (
            <Link
              key={item.path}
              href={item.path}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 px-2 py-1.5 rounded-xl min-w-[52px] transition-all",
                isActive
                  ? "text-emerald-600"
                  : "text-gray-500 active:text-gray-900"
              )}
            >
              <div className={cn(
                "flex items-center justify-center w-10 h-7 rounded-lg transition-colors",
                isActive && "bg-emerald-50"
              )}>
                <Icon className={cn("w-5 h-5", isActive && "scale-110")} />
              </div>
              <span className={cn(
                "text-[10px] leading-tight",
                isActive ? "font-bold" : "font-medium"
              )}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
