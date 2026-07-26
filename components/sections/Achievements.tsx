'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS_DATA } from '@/data/portfolio';
import { Counter } from '../ui/Counter';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Award, CheckCircle2, Code2, Briefcase, GitBranch, Terminal, Trophy } from 'lucide-react';

export function Achievements() {
  const iconMap: Record<string, React.ReactNode> = {
    Award: <Award className="w-6 h-6 text-amber-400" />,
    CheckCircle2: <CheckCircle2 className="w-6 h-6 text-emerald-400" />,
    Code2: <Code2 className="w-6 h-6 text-yellow-400" />,
    Briefcase: <Briefcase className="w-6 h-6 text-purple-400" />,
    GitBranch: <GitBranch className="w-6 h-6 text-cyan-400" />,
    Terminal: <Terminal className="w-6 h-6 text-rose-400" />,
  };

  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Section Title */}
      <div className="text-center space-y-4 mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest font-mono text-emerald-400 bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-800/40"
        >
          Key Milestones
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
        >
          Achievements & Performance Metrics
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-gray-400 text-base"
        >
          Quantifiable indicators reflecting continuous problem-solving practice and project delivery.
        </motion.p>
      </div>

      {/* Grid of Counters */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {ACHIEVEMENTS_DATA.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
          >
            <SpotlightCard className="h-full p-6 text-center bg-gray-950/80 border-gray-800 hover:border-emerald-500/40 flex flex-col justify-between items-center group">
              <div className="p-3 rounded-2xl bg-gray-900 border border-gray-800 mb-4 group-hover:scale-110 transition-transform">
                {iconMap[item.iconName] || <Trophy className="w-6 h-6 text-purple-400" />}
              </div>

              <div>
                <div className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 tracking-tight">
                  <Counter value={item.value} suffix={item.suffix} />
                </div>
                <h3 className="font-bold text-base text-white mt-2">{item.title}</h3>
                <p className="text-xs text-gray-400 mt-1 font-normal leading-relaxed">{item.description}</p>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
