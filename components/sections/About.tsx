'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SpotlightCard } from '../ui/SpotlightCard';
import { PERSONAL_INFO } from '@/data/portfolio';
import { GraduationCap, Database, LineChart, Code2, Cpu, BrainCircuit, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export function About() {
  const iconMap: Record<string, React.ReactNode> = {
    'Computer Science Graduate': <GraduationCap className="w-6 h-6 text-purple-400" />,
    'Data Analytics & EDA': <LineChart className="w-6 h-6 text-cyan-400" />,
    'Python & Scientific Stack': <Code2 className="w-6 h-6 text-yellow-400" />,
    'SQL & Database Design': <Database className="w-6 h-6 text-emerald-400" />,
    'Power BI & Visualization': <Sparkles className="w-6 h-6 text-amber-400" />,
    'Machine Learning & Gen AI': <BrainCircuit className="w-6 h-6 text-indigo-400" />,
    'Data Governance': <ShieldCheck className="w-6 h-6 text-blue-400" />,
    'Problem Solving & Agility': <Cpu className="w-6 h-6 text-rose-400" />,
  };

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Section Header */}
      <div className="text-center space-y-4 mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest font-mono text-purple-400 bg-purple-950/50 px-3 py-1 rounded-full border border-purple-800/40"
        >
          About Me
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
        >
          Data Analytics & Engineering Mindset
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto text-gray-400 text-base sm:text-lg"
        >
          Passionate about converting complex, unstructured datasets into predictive Machine Learning models and executive business intelligence dashboards.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Summary Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5"
        >
          <SpotlightCard className="h-full flex flex-col justify-between p-8 border-purple-500/20 bg-gray-950/80">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/30 text-white font-bold text-lg">
                  PM
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{PERSONAL_INFO.name}</h3>
                  <p className="text-xs text-purple-400 font-mono">Computer Science Graduate (2022-2026)</p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-gray-300 leading-relaxed">
                <p>{PERSONAL_INFO.summary}</p>
              </div>

              {/* Quick Specs */}
              <div className="pt-4 border-t border-gray-800/80 grid grid-cols-2 gap-4 text-xs">
                <div className="bg-gray-900/60 p-3 rounded-xl border border-gray-800">
                  <span className="text-gray-400 block">Degree</span>
                  <span className="text-white font-semibold">B.Tech CSE</span>
                </div>
                <div className="bg-gray-900/60 p-3 rounded-xl border border-gray-800">
                  <span className="text-gray-400 block">Academic Score</span>
                  <span className="text-emerald-400 font-semibold">CGPA 8.67 / 10</span>
                </div>
                <div className="bg-gray-900/60 p-3 rounded-xl border border-gray-800">
                  <span className="text-gray-400 block">Primary Stack</span>
                  <span className="text-purple-300 font-semibold">Python & SQL</span>
                </div>
                <div className="bg-gray-900/60 p-3 rounded-xl border border-gray-800">
                  <span className="text-gray-400 block">Location</span>
                  <span className="text-white font-semibold">Hyderabad, India</span>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Right Column: Grid of Highlights */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PERSONAL_INFO.highlights.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
            >
              <SpotlightCard className="h-full p-6 bg-gray-900/40 hover:bg-gray-900/80 border-gray-800 hover:border-purple-500/40 transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 shrink-0">
                    {iconMap[item.title] || <CheckCircle2 className="w-6 h-6 text-purple-400" />}
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-white">{item.title}</h4>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
