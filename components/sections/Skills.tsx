'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS_DATA } from '@/data/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Search, Sparkles, Code, Database, Cpu, Wrench, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Programming',
    'Data Analytics',
    'Libraries',
    'Machine Learning',
    'Databases',
    'Tools',
    'Learning',
  ];

  const filteredSkills = SKILLS_DATA.filter((skill) => {
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
    const matchesSearch =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getBadgeColor = (level?: string) => {
    switch (level) {
      case 'Advanced':
        return 'bg-purple-950/80 text-purple-300 border-purple-800/60';
      case 'Proficient':
        return 'bg-cyan-950/80 text-cyan-300 border-cyan-800/60';
      case 'Intermediate':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60';
      case 'Learning':
        return 'bg-amber-950/80 text-amber-300 border-amber-800/60';
      default:
        return 'bg-gray-800 text-gray-300 border-gray-700';
    }
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Section Title */}
      <div className="text-center space-y-4 mb-12">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest font-mono text-cyan-400 bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-800/40"
        >
          Technical Ecosystem
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
        >
          Skills & Technical Expertise
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-gray-400 text-base"
        >
          Comprehensive suite of programming languages, analytical frameworks, databases, and modern developer tools.
        </motion.p>
      </div>

      {/* Controls: Search & Category Tabs */}
      <div className="space-y-6 mb-12">
        {/* Search Bar */}
        <div className="max-w-md mx-auto relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search skills (e.g. Python, SQL, Power BI, Pandas)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 text-sm rounded-xl bg-gray-900/80 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/60 transition-all backdrop-blur-md"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                'px-4 py-2 text-xs font-semibold rounded-xl border transition-all duration-200',
                selectedCategory === cat
                  ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-600/30'
                  : 'bg-gray-900/60 text-gray-400 border-gray-800 hover:text-white hover:border-gray-700'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Skills Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <AnimatePresence>
          {filteredSkills.map((skill) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
            >
              <SpotlightCard className="h-full p-5 bg-gray-900/50 hover:bg-gray-900/90 border-gray-800 hover:border-purple-500/40 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="font-bold text-base text-white group-hover:text-purple-300 transition-colors">
                      {skill.name}
                    </h3>
                    <span
                      className={cn(
                        'px-2 py-0.5 text-[10px] font-mono rounded-md border',
                        getBadgeColor(skill.level)
                      )}
                    >
                      {skill.level}
                    </span>
                  </div>
                  {skill.description && (
                    <p className="text-xs text-gray-400 leading-relaxed font-normal">{skill.description}</p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-gray-800/60 flex items-center justify-between text-[11px] text-gray-500 font-mono">
                  <span>{skill.category}</span>
                  <Sparkles className="w-3 h-3 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredSkills.length === 0 && (
        <div className="text-center py-16 text-gray-500 text-sm">
          No skills found matching &quot;{searchQuery}&quot;. Try a different search query.
        </div>
      )}
    </section>
  );
}
