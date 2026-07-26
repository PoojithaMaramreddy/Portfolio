'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS_DATA } from '@/data/portfolio';
import { Project } from '@/types/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';
import { CaseStudyModal } from './CaseStudyModal';
import { Github, ExternalLink, FileText, ArrowUpRight, CheckCircle2, Cpu, BarChart3, Database, Layers } from 'lucide-react';

export function Projects() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Section Header */}
      <div className="text-center space-y-4 mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest font-mono text-purple-400 bg-purple-950/50 px-3 py-1 rounded-full border border-purple-800/40"
        >
          Featured Work
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
        >
          Production-Grade Projects
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-gray-400 text-base"
        >
          End-to-end data analytics platforms, predictive machine learning models, and IoT safety systems built for business impact.
        </motion.p>
      </div>

      {/* Projects Stack */}
      <div className="space-y-12">
        {PROJECTS_DATA.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <SpotlightCard className="p-8 sm:p-10 border-gray-800 hover:border-purple-500/40 bg-gray-950/80">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Side: Project Metadata */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 text-xs font-mono font-semibold rounded-full bg-purple-950/80 text-purple-300 border border-purple-800">
                      {project.category}
                    </span>
                    <span className="text-xs text-gray-400 font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Featured Case Study
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{project.title}</h3>
                    <p className="text-sm font-medium text-purple-400 mt-1">{project.subtitle}</p>
                  </div>

                  <p className="text-sm text-gray-300 leading-relaxed">{project.description}</p>

                  {/* Key Architecture Bullet Highlights */}
                  <div className="space-y-2 pt-2">
                    {project.caseStudy.solutionArchitecture.slice(0, 2).map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-gray-400">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technology Tags */}
                  <div className="pt-2">
                    <span className="text-xs font-mono uppercase text-gray-500 block mb-2">Technologies Used</span>
                    <div className="flex flex-wrap gap-2">
                      {project.technology.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium rounded-lg bg-gray-900 border border-gray-800 text-gray-300 hover:text-white hover:border-purple-500/40 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-800">
                    <button
                      onClick={() => setSelectedCaseStudy(project)}
                      className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 rounded-xl shadow-lg shadow-purple-600/25 transition-all hover:scale-105"
                    >
                      <FileText className="w-4 h-4" /> View Full Case Study
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-gray-300 hover:text-white bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-xl transition-all hover:scale-105"
                      >
                        <Github className="w-4 h-4" /> GitHub Code
                      </a>
                    )}

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 bg-cyan-950/40 hover:bg-cyan-900/60 border border-cyan-800/60 rounded-xl transition-all hover:scale-105"
                      >
                        <ExternalLink className="w-4 h-4" /> Live Repository
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Side: Visual Metrics Grid / Interactive Card */}
                <div className="lg:col-span-5">
                  <div className="bg-gray-900/90 border border-gray-800 rounded-2xl p-6 space-y-6 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

                    <div className="flex items-center justify-between border-b border-gray-800 pb-4">
                      <div className="flex items-center gap-2 text-xs font-mono text-purple-400">
                        <BarChart3 className="w-4 h-4" /> Project Impact Metrics
                      </div>
                      <span className="text-[10px] text-gray-500 font-mono">VERIFIED DATA</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {project.caseStudy.metrics.map((m, idx) => (
                        <div key={idx} className="bg-gray-950/80 p-4 rounded-xl border border-gray-800 text-center">
                          <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-gray-400 mt-1 font-medium">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Key finding highlight */}
                    <div className="bg-purple-950/30 border border-purple-800/40 p-4 rounded-xl">
                      <div className="text-xs font-semibold text-purple-300 mb-1 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" /> Key Architectural Outcome
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed">{project.caseStudy.keyFindings[0]}</p>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Case Study Modal Popup */}
      <CaseStudyModal project={selectedCaseStudy} onClose={() => setSelectedCaseStudy(null)} />
    </section>
  );
}
