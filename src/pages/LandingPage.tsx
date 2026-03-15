import { motion } from 'motion/react';
import { Sparkles, ArrowRight, BrainCircuit, Globe, BookOpen, GraduationCap } from 'lucide-react';
import { useLocation } from 'wouter';

export default function LandingPage() {
  const [, setLocation] = useLocation();

  const handleEnterClassroom = async () => {
    try {
      if (window.aistudio) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
          await window.aistudio.openSelectKey();
        }
      }
    } catch (e) {
      console.warn("API Key selection failed", e);
    }
    setLocation('/tutor');
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#141414] font-sans selection:bg-[#141414] selection:text-white">
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-600/20">
            <GraduationCap size={24} />
          </div>
          <span className="font-serif italic font-bold text-2xl tracking-tight">A+ AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
          <a href="#features" className="hover:text-emerald-600 transition-colors">Features</a>
          <a href="#subjects" className="hover:text-emerald-600 transition-colors">Subjects</a>
          <a href="#pricing" className="hover:text-emerald-600 transition-colors">Pricing</a>
        </div>
        <button 
          onClick={handleEnterClassroom}
          className="px-6 py-2.5 bg-[#141414] text-white rounded-full text-sm font-medium hover:scale-105 transition-all"
        >
          Sign In
        </button>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-20 lg:py-32 flex flex-col items-center text-center">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-gray-200 mb-8 shadow-sm"
        >
          <Sparkles size={14} className="text-emerald-600" />
          <span className="text-[10px] font-mono uppercase tracking-widest font-semibold">Next-Gen Egyptian AI Tutor</span>
        </motion.div>

        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-6xl lg:text-8xl font-serif italic tracking-tight mb-8 leading-[0.9]"
        >
          Learn Smarter,<br />Not Harder.
        </motion.h1>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl text-lg lg:text-xl text-gray-500 leading-relaxed mb-12"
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
            className="group px-8 py-4 bg-emerald-600 text-white rounded-full flex items-center gap-3 hover:scale-105 transition-all shadow-xl shadow-emerald-600/20"
          >
            <span className="font-medium">Start Learning Free</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 bg-white border border-gray-200 rounded-full font-medium hover:bg-gray-50 transition-all shadow-sm">
            Watch Demo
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
            <div key={i} className="p-8 bg-white rounded-3xl border border-gray-100 text-left shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-lg font-serif italic mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
