import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LiveTutor } from './components/LiveTutor';
import { CurriculumGraph } from './components/CurriculumGraph';
import { MemoryBank } from './components/MemoryBank';
import { BookOpen, GraduationCap, Sparkles, ArrowRight, BrainCircuit, Globe } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');

  const handleEnterClassroom = async () => {
    try {
      if (window.aistudio?.hasSelectedApiKey) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
          await window.aistudio.openSelectKey();
        }
      }
    } catch (e) {
      console.warn("API Key selection skipped or failed", e);
    }
    setView('dashboard');
  };

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-[#141414] selection:text-[#E4E3E0]">
      <AnimatePresence mode="wait">
        {view === 'landing' ? (
          <motion.main 
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-7xl mx-auto px-6 py-20 lg:py-32 flex flex-col items-center text-center"
          >
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-[#141414]/10 mb-8"
            >
              <Sparkles size={14} className="text-emerald-600" />
              <span className="text-[10px] font-mono uppercase tracking-widest font-semibold">Next-Gen Egyptian AI Tutor</span>
            </motion.div>

            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-6xl lg:text-8xl font-serif italic tracking-tight mb-8"
            >
              Nile Tutor
            </motion.h1>

            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="max-w-2xl text-lg lg:text-xl text-[#141414]/60 leading-relaxed mb-12"
            >
              The first AI tutor built specifically for the Egyptian curriculum. 
              Real-time voice interaction, homework scanning, and a deep understanding 
              of the academic map—all in your local dialect.
            </motion.p>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button 
                onClick={handleEnterClassroom}
                className="group px-8 py-4 bg-[#141414] text-[#E4E3E0] rounded-full flex items-center gap-3 hover:scale-105 transition-all"
              >
                <span className="font-medium">Enter Classroom</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white border border-[#141414]/10 rounded-full font-medium hover:bg-[#141414]/5 transition-all">
                View Curriculum Map
              </button>
            </motion.div>

            {/* Features Grid */}
            <motion.div 
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 w-full"
            >
              {[
                {
                  icon: <BrainCircuit className="text-emerald-600" />,
                  title: "Live API Interaction",
                  desc: "Zero-lag voice conversation that feels like a real human tutor."
                },
                {
                  icon: <Globe className="text-blue-600" />,
                  title: "Egyptian Dialect",
                  desc: "Speaks and understands the local dialect for natural learning."
                },
                {
                  icon: <BookOpen className="text-orange-600" />,
                  title: "Graph RAG Memory",
                  desc: "Remembers your progress and connects topics across the curriculum."
                }
              ].map((feature, i) => (
                <div key={i} className="p-8 bg-white/50 backdrop-blur-sm rounded-3xl border border-[#141414]/5 text-left">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-serif italic mb-2">{feature.title}</h3>
                  <p className="text-sm text-[#141414]/50 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </motion.div>
          </motion.main>
        ) : (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="p-6 lg:p-10"
          >
            <header className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#141414] flex items-center justify-center text-[#E4E3E0]">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-serif italic">Nile Tutor Dashboard</h2>
                  <p className="text-[10px] font-mono uppercase tracking-widest opacity-30">Academic Session v1.0</p>
                </div>
              </div>
              <button 
                onClick={() => setView('landing')}
                className="text-xs font-mono uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity"
              >
                Exit Session
              </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Tutor Interface */}
              <div className="lg:col-span-7 space-y-8">
                <LiveTutor />
                <CurriculumGraph />
              </div>

              {/* Right Column: Memory Bank & Stats */}
              <div className="lg:col-span-5">
                <MemoryBank />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Branding */}
      <footer className="fixed bottom-6 left-6 z-50 pointer-events-none">
        <div className="flex items-center gap-3 opacity-20">
          <div className="w-8 h-px bg-[#141414]" />
          <span className="text-[10px] font-mono uppercase tracking-widest">Nile AI Systems</span>
        </div>
      </footer>
    </div>
  );
}
