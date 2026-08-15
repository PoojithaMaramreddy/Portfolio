'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Education } from '@/components/sections/Education';
import { Certifications } from '@/components/sections/Certifications';
import { Achievements } from '@/components/sections/Achievements';
import { GithubSection } from '@/components/sections/GithubSection';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { ResumeModal } from '@/components/sections/ResumeModal';
import { CaseStudyModal } from '@/components/sections/CaseStudyModal';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { ParticleBackground } from '@/components/ui/ParticleBackground';
import { useToast } from '@/hooks/useToast';
import { PROJECTS_DATA } from '@/data/portfolio';
import { Project } from '@/types/portfolio';

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<Project | null>(null);
  const { toasts, showToast, removeToast } = useToast();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenCaseStudy = (projectId: string) => {
    const foundProject = PROJECTS_DATA.find((p) => p.id === projectId);
    if (foundProject && foundProject.caseStudy) {
      setSelectedCaseStudy(foundProject);
    } else {
      showToast('Case Study Unavailable', 'Full case study document is currently being compiled.', 'info');
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-950 text-white">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-400 p-0.5 animate-bounce shadow-xl shadow-purple-500/20">
          <div className="w-full h-full bg-gray-950 rounded-[14px] flex items-center justify-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300 text-xl font-mono">
            PM
          </div>
        </div>
        <p className="mt-4 text-xs font-mono text-purple-400 tracking-widest uppercase">
          Loading Portfolio...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-purple-500 selection:text-white relative overflow-x-hidden">
      {/* Background Particle Mesh Canvas */}
      <ParticleBackground />

      {/* Ambient Glow Orbs */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Top Navbar */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Hero Section */}
      <Hero
        onOpenResume={() => setIsResumeOpen(true)}
        onShowToast={showToast}
      />

      {/* About Candidate Section */}
      <About />

      {/* Categorized Skills Ecosystem */}
      <Skills />

      {/* Featured Data Science & ML Projects */}
      <Projects />

      {/* Education Timeline */}
      <Education />

      {/* HackerRank & Professional Certifications */}
      <Certifications />

      {/* Quantifiable Metrics & Achievements */}
      <Achievements />

      {/* Open Source GitHub Activity */}
      <GithubSection />

      {/* Contact Form & Information */}
      <Contact onShowToast={showToast} />

      {/* Website Footer */}
      <Footer />

      {/* ATS Printable Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onShowToast={showToast}
      />

      {/* Project Case Study Deep Dive Modal */}
      <CaseStudyModal
        project={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />

      {/* Global Toast Notifications Container */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
