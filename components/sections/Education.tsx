'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATION_DATA } from '@/data/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';
import { GraduationCap, Award, BookOpen, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

export function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Section Title */}
      <div className="text-center space-y-4 mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest font-mono text-indigo-400 bg-indigo-950/50 px-3 py-1 rounded-full border border-indigo-800/40"
        >
          Academic Foundation
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
        >
          Education & Academic Honors
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-gray-400 text-base"
        >
          Rigorous Computer Science degree grounding in algorithms, database engineering, software development, and statistical analytics.
        </motion.p>
      </div>

      {/* Apple-Style Vertical Timeline Container */}
      <div className="max-w-4xl mx-auto relative">
        {/* Central Vertical Line */}
        <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-indigo-500 to-transparent -translate-x-1/2 hidden sm:block" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SpotlightCard className="p-8 sm:p-10 border-gray-800 hover:border-purple-500/40 bg-gray-950/80">
            <div className="flex flex-col md:flex-row items-start justify-between gap-6 pb-6 border-b border-gray-800">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/80 text-purple-300 text-xs font-mono border border-purple-800">
                  <GraduationCap className="w-4 h-4" /> Degree Program
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight">{EDUCATION_DATA.degree}</h3>
                <h4 className="text-lg font-semibold text-purple-400">{EDUCATION_DATA.field}</h4>
                <p className="text-sm text-gray-300 flex items-center gap-2">
                  <span>{EDUCATION_DATA.institution}</span>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" /> {EDUCATION_DATA.location}
                  </span>
                </p>
              </div>

              {/* CGPA Badge */}
              <div className="bg-gradient-to-tr from-purple-950 to-indigo-950 border border-purple-800/60 p-5 rounded-2xl text-center shrink-0 shadow-lg shadow-purple-950/40">
                <span className="text-xs text-gray-400 font-mono block">ACADEMIC CGPA</span>
                <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-300">
                  {EDUCATION_DATA.cgpa}
                </span>
                <span className="text-[11px] text-gray-400 block mt-1 flex items-center justify-center gap-1">
                  <Calendar className="w-3 h-3 text-purple-400" /> {EDUCATION_DATA.period}
                </span>
              </div>
            </div>

            {/* Academic Highlights */}
            <div className="pt-6 space-y-4">
              <h5 className="text-sm font-semibold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <Award className="w-4 h-4 text-purple-400" /> Key Academic Achievements
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EDUCATION_DATA.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 bg-gray-900/40 p-3.5 rounded-xl border border-gray-800/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-gray-300 leading-relaxed">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Coursework */}
            <div className="pt-6 border-t border-gray-800/60 space-y-3">
              <h5 className="text-sm font-semibold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" /> Specialized Computer Science & Data Curriculum
              </h5>
              <div className="flex flex-wrap gap-2">
                {EDUCATION_DATA.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gray-900 border border-gray-800 text-gray-300 hover:text-white hover:border-purple-500/40 transition-colors"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
