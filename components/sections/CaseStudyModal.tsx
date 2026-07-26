'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle, TrendingUp, Cpu, Database, BarChart3, ShieldCheck } from 'lucide-react';
import { Project } from '@/types/portfolio';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden my-8"
        >
          {/* Top Banner */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800 bg-gray-950/80">
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-purple-400">
                Case Study Deep Dive
              </span>
              <h2 className="text-xl font-bold text-white mt-0.5">{project.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
              aria-label="Close case study modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-8 max-h-[78vh] overflow-y-auto space-y-8 text-gray-300">
            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {project.caseStudy.metrics.map((m, idx) => (
                <div key={idx} className="bg-gray-950/60 p-4 rounded-xl border border-gray-800 text-center">
                  <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                    {m.value}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">{m.label}</div>
                </div>
              ))}
            </div>

            {/* Subtitle & Problem Statement */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Database className="w-5 h-5 text-purple-400" /> Executive Overview & Problem
              </h3>
              <p className="text-sm leading-relaxed text-gray-300 bg-gray-950/50 p-4 rounded-xl border border-gray-800/80">
                {project.caseStudy.problemStatement}
              </p>
            </div>

            {/* Solution & System Architecture */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" /> Solution & Engineering Architecture
              </h3>
              <div className="space-y-2">
                {project.caseStudy.solutionArchitecture.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-gray-950/40 p-3 rounded-lg border border-gray-800/60">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-300">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Findings */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-amber-400" /> Key Insights & Analytics Discoveries
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {project.caseStudy.keyFindings.map((finding, idx) => (
                  <li key={idx} className="bg-purple-950/20 border border-purple-800/40 p-4 rounded-xl text-xs text-purple-200">
                    {finding}
                  </li>
                ))}
              </ul>
            </div>

            {/* Business Impact */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" /> Measurable Business Impact
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {project.caseStudy.businessImpact.map((impact, idx) => (
                  <div key={idx} className="bg-gray-950/60 p-4 rounded-xl border border-gray-800 text-xs text-gray-300">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 mb-2" />
                    {impact}
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Pills & External Links */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-800">
              <div className="flex flex-wrap gap-2">
                {project.technology.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs rounded-md bg-gray-800 text-gray-300 border border-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <Github className="w-4 h-4" /> View GitHub Repo
                  </a>
                )}
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-purple-600 hover:bg-purple-500 rounded-lg transition-colors shadow-lg shadow-purple-500/20"
                  >
                    <ExternalLink className="w-4 h-4" /> Live Repository / Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
