'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight, FileText, Download, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolio';
import { SITE_CONFIG } from '@/constants/site';
import { TypingEffect } from '../ui/TypingEffect';
import { ParticleBackground } from '../ui/ParticleBackground';

interface HeroProps {
  onOpenResume: () => void;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'info' | 'error') => void;
}

export function Hero({ onOpenResume, onShowToast }: HeroProps) {
  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    onShowToast('Email Copied!', `${PERSONAL_INFO.email} copied to clipboard.`, 'success');
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Particle Effect */}
      <ParticleBackground />

      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        {/* Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-950/40 text-purple-300 text-xs font-medium backdrop-blur-md shadow-lg shadow-purple-900/20"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="w-2 h-2 rounded-full bg-emerald-400 absolute" />
          <span>Open to Entry-Level Data & ML Roles</span>
          <span className="text-gray-500">•</span>
          <span className="flex items-center gap-1 text-gray-400">
            <MapPin className="w-3 h-3 text-purple-400" /> {PERSONAL_INFO.location}
          </span>
        </motion.div>

        {/* Main Headings */}
        <div className="space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg sm:text-xl text-purple-400 font-mono tracking-wide"
          >
            {PERSONAL_INFO.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-none"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-100 to-gray-400">
              {PERSONAL_INFO.name}
            </span>
          </motion.h1>

          {/* Typing Effect Role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl sm:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 min-h-[2.5rem] flex items-center justify-center"
          >
            <TypingEffect words={PERSONAL_INFO.roles} />
          </motion.div>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-gray-400 leading-relaxed font-normal"
        >
          &quot;{PERSONAL_INFO.tagline}&quot;
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-4"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 shadow-xl shadow-purple-600/30 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <button
            onClick={onOpenResume}
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-gray-200 bg-gray-900/80 hover:bg-gray-800 border border-gray-700/80 backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 hover:border-purple-500/50 hover:text-white"
          >
            <Download className="w-4 h-4 text-purple-400 group-hover:translate-y-0.5 transition-transform" />
            <span>Download Resume</span>
          </button>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-gray-200 bg-gray-900/80 hover:bg-gray-800 border border-gray-700/80 backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 hover:border-cyan-500/50 hover:text-white"
          >
            <Mail className="w-4 h-4 text-cyan-400" />
            <span>Contact Me</span>
          </a>
        </motion.div>

        {/* Social Icons Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-5 pt-6"
        >
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-xl bg-gray-900/70 border border-gray-800 text-gray-400 hover:text-white hover:border-purple-500/50 hover:bg-purple-950/30 transition-all hover:scale-110"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>

          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-xl bg-gray-900/70 border border-gray-800 text-gray-400 hover:text-white hover:border-purple-500/50 hover:bg-purple-950/30 transition-all hover:scale-110"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>

          <button
            onClick={handleCopyEmail}
            className="p-3 rounded-xl bg-gray-900/70 border border-gray-800 text-gray-400 hover:text-white hover:border-purple-500/50 hover:bg-purple-950/30 transition-all hover:scale-110 relative group"
            aria-label="Copy Email Address"
            title="Click to copy email"
          >
            <Mail className="w-5 h-5" />
            <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900 text-xs text-purple-300 rounded border border-gray-800 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              Copy Email
            </span>
          </button>
        </motion.div>

        {/* Target Recruiter Ticker / Companies Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="pt-12 border-t border-gray-800/80"
        >
          <p className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-4">
            Targeting Opportunities at Top Companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto opacity-75">
            {SITE_CONFIG.targetCompanies.map((company) => (
              <span
                key={company}
                className="px-3 py-1 text-xs rounded-full bg-gray-900/50 border border-gray-800 text-gray-400 hover:text-purple-300 hover:border-purple-500/30 transition-colors"
              >
                {company}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
