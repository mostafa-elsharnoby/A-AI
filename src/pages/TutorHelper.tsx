import { Layout } from "../components/Layout";
import { LiveTutor } from "../components/LiveTutor";
import { CurriculumGraph } from "../components/CurriculumGraph";
import { MemoryBank } from "../components/MemoryBank";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export default function TutorHelper() {
  return (
    <Layout 
      title="AI Tutor Helper" 
      subtitle="Your personal Egyptian curriculum expert"
      extraHeader={
        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full">
          <Sparkles size={12} className="text-emerald-600" />
          <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase tracking-widest">Live Session</span>
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
        {/* Left Column: Tutor Interface */}
        <div className="lg:col-span-7 space-y-8 flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1"
          >
            <LiveTutor />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <CurriculumGraph />
          </motion.div>
        </div>

        {/* Right Column: Memory Bank & Stats */}
        <div className="lg:col-span-5 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <MemoryBank />
          </motion.div>
          
          {/* Quick Tips / Session Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm"
          >
            <h3 className="text-sm font-serif italic mb-4">Session Tips</h3>
            <ul className="space-y-3">
              {[
                "Hold your homework up to the camera for instant help.",
                "Ask for a video explanation for complex topics.",
                "Speak in your natural Egyptian dialect."
              ].map((tip, i) => (
                <li key={i} className="flex gap-3 text-xs text-gray-500 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                  {tip}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
