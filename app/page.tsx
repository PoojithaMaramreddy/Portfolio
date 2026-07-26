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
import { ToastContainer } from '@/components/ui/ToastContainer';
import { useToast } from '@/hooks/useToast';
import { Sparkles } from 'lucide-react';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { toasts, showToast, removeToast } = useToast();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-950 text-white"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-400 p-0.5 animate-bounce">
              <div className="w-full h-full bg-gray-950 rounded-[14px] flex items-center justify-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300 text-xl">
                PM
              </div>
            </div>
            <p className="mt-4 text-xs font-mono text-purple-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 animate-spin" />
              Initializing Poojitha Maramreddy Portfolio...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <div className="relative min-h-screen bg-gray-950 text-gray-100 overflow-hidden">
          {/* Top Sticky Navbar */}
          <Navbar onOpenResume={() => setResumeOpen(true)} />

          {/* Portfolio Sections */}
          <main className="relative z-10 space-y-12">
            <Hero onOpenResume={() => setResumeOpen(true)} onShowToast={showToast} />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Certifications />
            <Achievements />
            <GithubSection />
            <Contact onShowToast={showToast} />
          </main>

          {/* Footer */}
          <Footer />

          {/* Resume Viewer Modal */}
          <ResumeModal
            isOpen={resumeOpen}
            onClose={() => setResumeOpen(false)}
            onShowToast={showToast}
          />

          {/* Toast Notification Container */}
          <ToastContainer toasts={toasts} onRemove={removeToast} />
        </div>
      )}
    </>
  );
}
