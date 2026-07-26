'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CERTIFICATIONS_DATA } from '@/data/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Award, ExternalLink, ShieldCheck, Star, Sparkles, CheckCircle2 } from 'lucide-react';

export function Certifications() {
  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Section Title */}
      <div className="text-center space-y-4 mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest font-mono text-amber-400 bg-amber-950/50 px-3 py-1 rounded-full border border-amber-800/40"
        >
          Verified Credentials
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
        >
          Certifications & Badges
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-gray-400 text-base"
        >
          Industry-validated credentials proving advanced SQL query optimization, Python programming, and data manipulation expertise.
        </motion.p>
      </div>

      {/* Grid of Certifications */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CERTIFICATIONS_DATA.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.15 }}
          >
            <SpotlightCard className="h-full p-6 bg-gray-950/80 border-gray-800 hover:border-amber-500/40 flex flex-col justify-between group">
              <div className="space-y-4">
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-300 p-[1px] shadow-lg shadow-amber-500/20">
                    <div className="w-full h-full bg-gray-950 rounded-[11px] flex items-center justify-center">
                      <Award className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform" />
                    </div>
                  </div>
                  <span className="px-2.5 py-1 text-[11px] font-mono font-semibold rounded-full bg-amber-950/80 text-amber-300 border border-amber-800/60 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> {cert.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-mono mt-1">{cert.issuer}</p>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed font-normal">{cert.description}</p>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 text-[10px] font-mono rounded bg-gray-900 border border-gray-800 text-gray-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verify Button */}
              <div className="pt-6 border-t border-gray-800/60 mt-6">
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-gray-200 hover:text-white bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-amber-500/40 rounded-xl transition-all"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
