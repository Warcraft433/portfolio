import profile from '../assets/profile.jpeg';
import { ArchitectureViz } from '../components/ArchitectureViz';
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Code2, Database } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const About: React.FC = () => {
  const { bio } = portfolioData.personalInfo;

  const highlights = [
    {
      icon: <Code2 size={20} className="text-[#ff963e]" />,
      title: "Java Backend Engineering",
      text: "Writing clean, modular Core Java with OOP, JDBC, Servlets, and Spring Boot REST APIs."
    },
    {
      icon: <Database size={20} className="text-[#ffc16b]" />,
      title: "Database & SQL Systems",
      text: "Designing normalized MySQL schemas, handling structured CRUD operations, and writing optimized queries."
    },
    {
      icon: <ShieldCheck size={20} className="text-[#ff963e]" />,
      title: "AI & Computer Vision",
      text: "Deploying edge inference scripts using YOLOv8 & OpenCV pipelines for automated defect detection."
    }
  ];

  return (
    <section id="about" className="py-24 border-t border-[#e7d6c8] dark:border-[#493529] bg-[#fffbf6]/40 dark:bg-[#0d1117]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-left mb-10 flex items-center gap-5">
          <img className="w-20 h-20 rounded-full object-cover border-2 border-[#ff934a]" src={profile} alt="Adarsh A" />
          <div>
          <span className="text-xs text-[#ff963e] font-mono font-bold uppercase tracking-wider">01 // PROFILE</span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-[#231a14] dark:text-[#fffaf5] mt-1">About Me</h2>
          <div className="h-0.5 w-12 bg-[#ff963e] mt-2 shadow-[0_0_8px_rgba(255,150,62,0.5)]" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Bio text column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-5 text-[#655043] dark:text-[#c8bcb3] text-base md:text-lg leading-relaxed font-sans"
          >
            <p className="text-[#231a14] dark:text-[#fffaf5] font-semibold text-lg md:text-xl leading-snug">
              Hi, I'm Adarsh A. I'm a Java developer focused on building robust backend systems, scalable APIs, and clean software architectures.
            </p>
            <p className="leading-relaxed font-normal">
              {bio}
            </p>
            <p className="leading-relaxed font-normal">
              {portfolioData.personalInfo.careerSummary}
            </p>
            
            <div className="p-4 rounded-xl border border-[#e7d6c8] bg-white dark:border-[#493529] dark:bg-[#1b1715] flex items-center gap-3 font-mono text-xs shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#ff963e] animate-pulse flex-shrink-0" />
              <span className="text-[#231a14] dark:text-[#fffaf5] font-semibold">Actively seeking Java Backend Developer & Full Stack opportunities.</span>
            </div>
            <details className="max-w-md">
              <summary className="cursor-pointer text-sm font-semibold mb-3">Explore my stack diagram</summary>
              <ArchitectureViz />
            </details>
          </motion.div>

          {/* Highlights Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 flex flex-col gap-4"
          >
            {highlights.map((h, i) => (
              <div
                key={i}
                className="p-5 rounded-xl border border-[#e7d6c8] bg-white hover:border-[#ff963e]/50 dark:border-[#493529] dark:bg-[#1b1715] dark:hover:border-[#ffc16b]/50 dark:hover:bg-[#261c16] hover:shadow-sm transition-all duration-200 flex items-start gap-4 group"
              >
                <div className="p-2.5 rounded-lg bg-[#fcf7f1] border border-[#e7d6c8] dark:bg-[#0d1117] dark:border-[#493529] flex-shrink-0">
                  {h.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold font-display text-[#231a14] dark:text-[#fffaf5] mb-1 group-hover:text-[#ff963e] dark:group-hover:text-[#ffc16b] transition-colors">
                    {h.title}
                  </h3>
                  <p className="text-sm text-[#655043] dark:text-[#a8978b] font-sans leading-relaxed">
                    {h.text}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
};
