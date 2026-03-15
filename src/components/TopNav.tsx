import { GraduationCap, Bell, Search } from "lucide-react";
import { Link } from "wouter";

export function TopNav() {
  return (
    <header className="h-16 border-b border-gray-200 bg-white/80 backdrop-blur-md flex items-center justify-between px-4 lg:px-8 sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
            <GraduationCap size={18} />
          </div>
          <span className="font-serif italic font-bold text-xl tracking-tight">A+ AI</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-full border border-gray-200">
          <Search size={14} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search lessons..." 
            className="bg-transparent border-none text-xs focus:ring-0 w-48"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full">
          <span className="text-[10px] font-mono font-bold text-emerald-700">2,840</span>
          <span className="text-[10px] font-mono text-emerald-600 uppercase tracking-tighter">XP</span>
        </div>
        
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>
        
        <div className="w-8 h-8 rounded-full bg-gray-200 border border-gray-300 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/user/100/100" 
            alt="User" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}
