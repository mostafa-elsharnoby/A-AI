import React from 'react';
import { MOCK_STUDENT } from '../types';
import { BookOpen, Award, Clock, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

const data = [
  { name: 'Sun', score: 40 },
  { name: 'Mon', score: 55 },
  { name: 'Tue', score: 48 },
  { name: 'Wed', score: 70 },
  { name: 'Thu', score: 85 },
  { name: 'Fri', score: 82 },
  { name: 'Sat', score: 90 },
];

export const MemoryBank: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="flex items-center justify-between p-6 bg-white rounded-2xl border border-[#141414]/5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#141414] flex items-center justify-center text-white text-2xl font-serif italic">
            {MOCK_STUDENT.name[0]}
          </div>
          <div>
            <h2 className="text-xl font-serif italic text-[#141414]">{MOCK_STUDENT.name}</h2>
            <p className="text-xs font-mono uppercase tracking-widest opacity-50">{MOCK_STUDENT.grade}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-mono uppercase tracking-widest opacity-30 mb-1">Learning Streak</p>
          <p className="text-2xl font-serif italic">12 Days</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {MOCK_STUDENT.subjects.map((subject) => (
          <div key={subject.name} className="p-4 bg-white rounded-xl border border-[#141414]/5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#141414]">{subject.name}</span>
              <span className="text-[10px] font-mono opacity-50">{subject.progress}%</span>
            </div>
            <div className="h-1.5 w-full bg-[#141414]/5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#141414] transition-all duration-1000" 
                style={{ width: `${subject.progress}%` }}
              />
            </div>
            <div className="flex items-center gap-2 opacity-30">
              <Clock size={10} />
              <span className="text-[9px] font-mono uppercase">Last: {subject.lastStudied}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Learning Curve */}
      <div className="p-6 bg-white rounded-2xl border border-[#141414]/5">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="opacity-50" />
            <h3 className="text-xs font-mono uppercase tracking-widest opacity-50">Learning Curve</h3>
          </div>
        </div>
        <div className="h-[150px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#141414" 
                strokeWidth={2} 
                dot={false} 
              />
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#141414', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '10px',
                  fontFamily: 'monospace'
                }}
                itemStyle={{ color: '#fff' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Achievements */}
      <div className="p-6 bg-white rounded-2xl border border-[#141414]/5">
        <div className="flex items-center gap-2 mb-4">
          <Award size={16} className="opacity-50" />
          <h3 className="text-xs font-mono uppercase tracking-widest opacity-50">Memory Bank (Achievements)</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {MOCK_STUDENT.recentAchievements.map((achievement) => (
            <span 
              key={achievement}
              className="px-3 py-1 bg-[#141414]/5 rounded-full text-[10px] font-medium text-[#141414]"
            >
              {achievement}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
