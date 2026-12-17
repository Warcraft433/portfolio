import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Code2, Monitor, Cpu, Settings, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const Skills: React.FC = () => {
  const { skills } = portfolioData;

  const getCategoryIcon = (title: string) => {
    const lowercaseTitle = title.toLowerCase();
    if (lowercaseTitle.includes('programming')) return <Terminal size={18} className="text-[#ff963e]" />;
    if (lowercaseTitle.includes('java') || lowercaseTitle.includes('backend')) return <Code2 size={18} className="text-[#ff963e]" />;
    if (lowercaseTitle.includes('front')) return <Monitor size={18} className="text-[#ffc16b]" />;
    if (lowercaseTitle.includes('ai') || lowercaseTitle.includes('vision')) return <Cpu size={18} className="text-[#ff963e]" />;
    if (lowercaseTitle.includes('tool')) return <Settings size={18} className="text-[#ffc16b]" />;
    return <Layers size={18} className="text-[#ff963e]" />;
  };

  return (
    <section id="skills" className="py-24 border-t border-[#e7d6c8] dark:border-[#493529] bg-[#fffbf6]/20 dark:bg-[#0d1117]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-left mb-12">
          <span className="text-xs text-[#ff963e] font-mono font-bold uppercase tracking-wider">02 // TECH STACK</span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-[#231a14] dark:text-[#fffaf5] mt-1">Skills & Expertises</h2>
          <div className="h-0.5 w-12 bg-[#ff963e] mt-2 shadow-[0_0_8px_rgba(255,150,62,0.5)]" />
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-6 rounded-xl border border-[#e7d6c8] bg-white hover:border-[#ff963e]/50 dark:border-[#493529] dark:bg-[#1b1715] dark:hover:border-[#ffc16b]/50 hover:shadow-md transition-all duration-300 relative group"
            >
              {/* Corner Glow Effect (Dual Red/Blue) */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#ff963e]/10 via-[#ffc16b]/08 to-transparent rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Title & Icon */}
              <div className="flex items-center gap-2 mb-4 border-b border-[#e7d6c8] dark:border-[#493529] pb-3">
                <div className="p-1.5 rounded bg-[#fcf7f1] border border-[#e7d6c8] dark:bg-[#0d1117] dark:border-[#493529]">
                  {getCategoryIcon(category.title)}
                </div>
                <h3 className="text-sm md:text-base font-bold font-display text-[#231a14] dark:text-[#fffaf5] font-mono">
                  {category.title.toUpperCase()}
                </h3>
              </div>

              {/* Badges Flow */}
              <div className="flex flex-wrap gap-2 pt-1.5">
                {category.skills.map((skill) => {
                  const isRedSpecial = ['Java', 'Core Java', 'OOP', 'Spring Boot', 'YOLOv8'].includes(skill);
                  const isBlueSpecial = ['SQL', 'JDBC', 'REST APIs', 'React'].includes(skill);
                  return (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded text-xs font-semibold font-mono border transition-colors ${
                        isRedSpecial
                          ? 'bg-[#ff963e]/12 border-[#ff963e]/35 text-[#ff963e] hover:border-[#ff963e]/60'
                          : isBlueSpecial
                          ? 'bg-[#ffc16b]/10 border-[#ffc16b]/35 text-[#c86209] dark:text-[#ffc16b] hover:border-[#ffc16b]/60'
                          : 'bg-[#fcf7f1] border-[#e7d6c8] text-[#655043] hover:text-[#231a14] dark:bg-[#0d1117] dark:border-[#493529] dark:text-[#c8bcb3] dark:hover:text-[#fffaf5] dark:hover:border-[#a8978b]'
                      }`}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
