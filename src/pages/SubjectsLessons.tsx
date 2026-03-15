import { Layout } from "../components/Layout";
import { BookOpen, Play, Clock, Star } from "lucide-react";
import { motion } from "motion/react";

const lessons = [
  { title: "Introduction to Fractions", subject: "Mathematics", duration: "15m", rating: 4.8, image: "https://picsum.photos/seed/math1/400/250" },
  { title: "The Ancient Egyptian Empire", subject: "History", duration: "22m", rating: 4.9, image: "https://picsum.photos/seed/hist1/400/250" },
  { title: "Plant Cells & Photosynthesis", subject: "Science", duration: "18m", rating: 4.7, image: "https://picsum.photos/seed/sci1/400/250" },
  { title: "Arabic Grammar: Al-Idafa", subject: "Arabic", duration: "12m", rating: 4.6, image: "https://picsum.photos/seed/ara1/400/250" },
];

export default function SubjectsLessons() {
  return (
    <Layout title="My Lessons" subtitle="Continue your learning journey">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {lessons.map((lesson, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all"
          >
            <div className="aspect-video relative overflow-hidden">
              <img 
                src={lesson.image} 
                alt={lesson.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center text-emerald-600 scale-0 group-hover:scale-100 transition-transform">
                  <Play size={20} fill="currentColor" />
                </div>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-widest">{lesson.subject}</span>
                <div className="flex items-center gap-1 text-[10px] font-bold text-orange-500">
                  <Star size={10} fill="currentColor" />
                  {lesson.rating}
                </div>
              </div>
              <h3 className="font-serif italic text-sm mb-3 group-hover:text-emerald-600 transition-colors">{lesson.title}</h3>
              <div className="flex items-center gap-3 text-[10px] text-gray-400 font-medium">
                <div className="flex items-center gap-1">
                  <Clock size={10} />
                  {lesson.duration}
                </div>
                <div className="flex items-center gap-1">
                  <BookOpen size={10} />
                  Lesson
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Layout>
  );
}
