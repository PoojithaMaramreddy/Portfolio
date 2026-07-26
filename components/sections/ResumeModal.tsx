'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, Copy, Check, Mail, Phone, MapPin, Linkedin, Github, Award, BookOpen, Briefcase, Code } from 'lucide-react';
import { PERSONAL_INFO, EDUCATION_DATA, CERTIFICATIONS_DATA, PROJECTS_DATA, SKILLS_DATA } from '@/data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'info' | 'error') => void;
}

export function ResumeModal({ isOpen, onClose, onShowToast }: ResumeModalProps) {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const handleCopyResumeText = () => {
    const resumeText = `
POOJITHA MARAMREDDY
${PERSONAL_INFO.phone} | ${PERSONAL_INFO.email}
Location: ${PERSONAL_INFO.location}
LinkedIn: ${PERSONAL_INFO.linkedin}
GitHub: ${PERSONAL_INFO.github}

PROFESSIONAL SUMMARY
${PERSONAL_INFO.summary}

EDUCATION
${EDUCATION_DATA.degree} (${EDUCATION_DATA.field})
${EDUCATION_DATA.institution} | CGPA: ${EDUCATION_DATA.cgpa} (${EDUCATION_DATA.period})

PROJECTS
1. ${PROJECTS_DATA[0].title}
   Tech: ${PROJECTS_DATA[0].technology.join(', ')}
   - ${PROJECTS_DATA[0].description}

2. ${PROJECTS_DATA[1].title}
   Tech: ${PROJECTS_DATA[1].technology.join(', ')}
   - ${PROJECTS_DATA[1].description}

TECHNICAL SKILLS
Python, SQL, MySQL, Power BI, Excel, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn, Git, GitHub, VS Code, Jupyter Notebook

CERTIFICATIONS & BADGES
- ${CERTIFICATIONS_DATA[0].title}
- ${CERTIFICATIONS_DATA[1].title}
- ${CERTIFICATIONS_DATA[2].title}
    `.trim();

    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    onShowToast('Resume Copied!', 'Full resume text copied to clipboard.', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    // Generate downloadable text/html blob file formatted as resume
    const element = document.createElement('a');
    const resumeHtml = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8"/>
<title>Poojitha_Maramreddy_Resume</title>
<style>
body { font-family: Arial, sans-serif; margin: 40px; color: #111; line-height: 1.5; }
h1 { margin-bottom: 5px; font-size: 24px; text-transform: uppercase; letter-spacing: 1px; }
.contact { font-size: 13px; color: #444; margin-bottom: 20px; border-bottom: 2px solid #222; padding-bottom: 10px; }
.contact a { color: #0066cc; text-decoration: none; }
h2 { font-size: 14px; text-transform: uppercase; border-bottom: 1px solid #ccc; padding-bottom: 3px; margin-top: 20px; letter-spacing: 0.5px; }
p, li { font-size: 12.5px; }
ul { padding-left: 20px; margin-top: 5px; }
.flex-justify { display: flex; justify-content: space-between; font-weight: bold; }
</style>
</head>
<body>
<h1>Poojitha Maramreddy</h1>
<div class="contact">
Phone: ${PERSONAL_INFO.phone} | Email: ${PERSONAL_INFO.email} | Location: ${PERSONAL_INFO.location}<br/>
LinkedIn: <a href="${PERSONAL_INFO.linkedin}">${PERSONAL_INFO.linkedin}</a> | GitHub: <a href="${PERSONAL_INFO.github}">${PERSONAL_INFO.github}</a>
</div>

<h2>Professional Summary</h2>
<p>${PERSONAL_INFO.summary}</p>

<h2>Education</h2>
<div class="flex-justify">
<span>${EDUCATION_DATA.institution}</span>
<span>${EDUCATION_DATA.period}</span>
</div>
<div>${EDUCATION_DATA.degree} in ${EDUCATION_DATA.field} — CGPA: ${EDUCATION_DATA.cgpa}</div>

<h2>Technical Skills</h2>
<ul>
<li><strong>Programming:</strong> Python, SQL</li>
<li><strong>Data Analytics:</strong> Data Cleaning, Exploratory Analysis, Business Analytics, Data Visualization</li>
<li><strong>Libraries:</strong> Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn</li>
<li><strong>Databases & Tools:</strong> MySQL, Power BI, Microsoft Excel, Git, GitHub, VS Code, Jupyter Notebook</li>
</ul>

<h2>Projects</h2>
${PROJECTS_DATA.map(
  (p) => `
<div style="margin-bottom: 12px;">
<div class="flex-justify"><span>${p.title}</span></div>
<div style="font-size: 11.5px; color: #555; font-style: italic;">Tech Stack: ${p.technology.join(', ')}</div>
<p style="margin: 4px 0;">${p.description}</p>
<ul>
${p.caseStudy.solutionArchitecture.map((sa) => `<li>${sa}</li>`).join('')}
</ul>
</div>
`
).join('')}

<h2>Certifications & Achievements</h2>
<ul>
${CERTIFICATIONS_DATA.map((c) => `<li><strong>${c.title}:</strong> ${c.description}</li>`).join('')}
</ul>
</body>
</html>
    `;
    const file = new Blob([resumeHtml], { type: 'text/html' });
    element.href = URL.createObjectURL(file);
    element.download = 'Poojitha_Maramreddy_Resume.html';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    onShowToast('Resume Downloaded!', 'Resume exported as HTML/Doc.', 'success');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden my-8"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-gray-950/80">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-purple-500 animate-pulse" />
              <h3 className="font-semibold text-lg text-white">Poojitha Maramreddy - Professional Resume</h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyResumeText}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-300 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                title="Copy Resume Text"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-300 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                title="Print Resume"
              >
                <Printer className="w-3.5 h-3.5" />
                Print
              </button>
              <button
                onClick={handleDownloadPDF}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-purple-600 hover:bg-purple-500 rounded-lg transition-colors shadow-lg shadow-purple-500/25"
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </button>
              <button
                onClick={onClose}
                className="p-1.5 text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors ml-2"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Content Container */}
          <div className="p-8 max-h-[78vh] overflow-y-auto text-gray-200 space-y-6 bg-gray-900/90" id="resume-printable-area">
            {/* Name & Contact */}
            <div className="border-b border-gray-800 pb-6">
              <h1 className="text-3xl font-bold text-white tracking-tight">POOJITHA MARAMREDDY</h1>
              <p className="text-purple-400 font-medium mt-1">
                Data Analyst | Data Scientist | Python Developer | AI & ML Enthusiast
              </p>
              <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-400">
                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-purple-400" /> {PERSONAL_INFO.phone}</span>
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-purple-400" /> {PERSONAL_INFO.email}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-purple-400" /> {PERSONAL_INFO.location}</span>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-purple-300">
                  <Linkedin className="w-3.5 h-3.5 text-purple-400" /> LinkedIn
                </a>
                <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-purple-300">
                  <Github className="w-3.5 h-3.5 text-purple-400" /> GitHub
                </a>
              </div>
            </div>

            {/* Summary */}
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-400 flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4" /> Professional Summary
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed bg-gray-950/50 p-4 rounded-xl border border-gray-800">
                {PERSONAL_INFO.summary}
              </p>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-400 flex items-center gap-2 mb-3">
                <Award className="w-4 h-4" /> Education
              </h2>
              <div className="bg-gray-950/50 p-4 rounded-xl border border-gray-800 space-y-1">
                <div className="flex justify-between font-semibold text-white text-sm">
                  <span>{EDUCATION_DATA.institution}</span>
                  <span className="text-purple-400">{EDUCATION_DATA.period}</span>
                </div>
                <div className="text-xs text-gray-300">
                  {EDUCATION_DATA.degree} in {EDUCATION_DATA.field} &bull; <strong className="text-emerald-400">CGPA: {EDUCATION_DATA.cgpa}</strong>
                </div>
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-400 flex items-center gap-2 mb-3">
                <Code className="w-4 h-4" /> Technical Skills
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-gray-950/50 p-3 rounded-xl border border-gray-800">
                  <strong className="text-white block mb-1">Programming Languages & Databases:</strong>
                  <span className="text-gray-300">Python, SQL, MySQL, RDBMS</span>
                </div>
                <div className="bg-gray-950/50 p-3 rounded-xl border border-gray-800">
                  <strong className="text-white block mb-1">Data Science & Libraries:</strong>
                  <span className="text-gray-300">Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn</span>
                </div>
                <div className="bg-gray-950/50 p-3 rounded-xl border border-gray-800">
                  <strong className="text-white block mb-1">Data Analytics & BI:</strong>
                  <span className="text-gray-300">Data Cleaning, EDA, Power BI, Microsoft Excel, RFM Analysis</span>
                </div>
                <div className="bg-gray-950/50 p-3 rounded-xl border border-gray-800">
                  <strong className="text-white block mb-1">Developer Tools:</strong>
                  <span className="text-gray-300">Git, GitHub, VS Code, Jupyter Notebook, PyCharm</span>
                </div>
              </div>
            </div>

            {/* Projects */}
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-400 flex items-center gap-2 mb-3">
                <Briefcase className="w-4 h-4" /> Featured Projects
              </h2>
              <div className="space-y-4">
                {PROJECTS_DATA.map((proj) => (
                  <div key={proj.id} className="bg-gray-950/50 p-4 rounded-xl border border-gray-800 space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-white text-sm">{proj.title}</h3>
                      <span className="text-[11px] text-purple-300 px-2 py-0.5 rounded bg-purple-950/80 border border-purple-800">
                        {proj.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 font-mono">
                      Tech Stack: {proj.technology.join(', ')}
                    </p>
                    <p className="text-xs text-gray-300">{proj.description}</p>
                    <ul className="list-disc list-inside text-xs text-gray-400 space-y-1 pt-1">
                      {proj.caseStudy.solutionArchitecture.slice(0, 2).map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-400 flex items-center gap-2 mb-3">
                <Award className="w-4 h-4" /> Certifications & Honors
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                {CERTIFICATIONS_DATA.map((cert) => (
                  <div key={cert.id} className="bg-gray-950/50 p-3 rounded-xl border border-gray-800">
                    <h4 className="font-medium text-white">{cert.title}</h4>
                    <p className="text-gray-400 text-[11px] mt-1">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
