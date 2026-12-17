import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Trophy, Send, FileText, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from '../components/Icons';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const { socials } = portfolioData;
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${socials.email?.replace('mailto:', '')}?subject=Opportunity from Portfolio - ${formState.name}&body=${encodeURIComponent(formState.message + '\n\nFrom: ' + formState.name + ' (' + formState.email + ')')}`;
    window.open(mailtoUrl, '_blank');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-[#e7d6c8] dark:border-[#493529] bg-[#fffbf6]/20 dark:bg-[#0d1117]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-left mb-12">
          <span className="text-xs text-[#ff963e] font-mono font-bold uppercase tracking-wider">05 // COMMUNICATIONS</span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-[#231a14] dark:text-[#fffaf5] mt-1">Let's Build Something</h2>
          <div className="h-0.5 w-12 bg-[#ff963e] mt-2 shadow-[0_0_8px_rgba(255,150,62,0.5)]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-base text-[#655043] dark:text-[#c8bcb3] leading-relaxed font-sans font-medium">
              I am open to discuss <strong className="text-[#231a14] dark:text-[#fffaf5]">Java Backend Developer</strong>, <strong className="text-[#231a14] dark:text-[#fffaf5]">Java Full Stack</strong>, and software engineering opportunities in Bengaluru and across India. Let's connect!
            </p>

            <div className="space-y-3 font-mono text-xs">
              {/* Email */}
              {socials.email && (
                <a
                  href={socials.email}
                  className="flex items-center gap-3 p-4 rounded-xl border border-[#e7d6c8] bg-white hover:border-[#ff963e]/50 hover:bg-[#fcf7f1] dark:border-[#493529] dark:bg-[#1b1715] dark:hover:border-[#ff963e]/50 dark:hover:bg-[#261c16] transition-all duration-300 group shadow-sm"
                >
                  <div className="p-2 rounded bg-[#fcf7f1] border border-[#e7d6c8] dark:bg-[#0d1117] dark:border-[#493529] text-[#ff963e] group-hover:bg-[#ff963e] group-hover:text-white transition-colors">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#a8978b] block font-bold">OFFICIAL EMAIL</span>
                    <span className="text-[#231a14] dark:text-[#fffaf5] text-xs font-semibold">{socials.email.replace('mailto:', '')}</span>
                  </div>
                </a>
              )}

              {/* Phone */}
              {socials.phone && (
                <a
                  href={`tel:${socials.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 p-4 rounded-xl border border-[#e7d6c8] bg-white hover:border-[#ffc16b]/50 hover:bg-[#fcf7f1] dark:border-[#493529] dark:bg-[#1b1715] dark:hover:border-[#ffc16b]/50 dark:hover:bg-[#261c16] transition-all duration-300 group shadow-sm"
                >
                  <div className="p-2 rounded bg-[#fcf7f1] border border-[#e7d6c8] dark:bg-[#0d1117] dark:border-[#493529] text-[#ffc16b] group-hover:bg-[#ffc16b] group-hover:text-[#0d1117] transition-colors">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#a8978b] block font-bold">CONTACT PHONE</span>
                    <span className="text-[#231a14] dark:text-[#fffaf5] text-xs font-semibold">{socials.phone}</span>
                  </div>
                </a>
              )}

              {/* LinkedIn */}
              {socials.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl border border-[#e7d6c8] bg-white hover:border-[#ffc16b]/50 hover:bg-[#fcf7f1] dark:border-[#493529] dark:bg-[#1b1715] dark:hover:border-[#ffc16b]/50 dark:hover:bg-[#261c16] transition-all duration-300 group shadow-sm"
                >
                  <div className="p-2 rounded bg-[#fcf7f1] border border-[#e7d6c8] dark:bg-[#0d1117] dark:border-[#493529] text-[#ffc16b] group-hover:bg-[#ffc16b] group-hover:text-[#0d1117] transition-colors">
                    <LinkedinIcon size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#a8978b] block font-bold">PROFESSIONAL NETWORK</span>
                    <span className="text-[#231a14] dark:text-[#fffaf5] text-xs font-semibold">linkedin.com/in/adarsh-ece</span>
                  </div>
                </a>
              )}

              {/* GitHub */}
              {socials.github && (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl border border-[#e7d6c8] bg-white hover:border-[#ff963e]/50 hover:bg-[#fcf7f1] dark:border-[#493529] dark:bg-[#1b1715] dark:hover:border-[#ff963e]/50 dark:hover:bg-[#261c16] transition-all duration-300 group shadow-sm"
                >
                  <div className="p-2 rounded bg-[#fcf7f1] border border-[#e7d6c8] dark:bg-[#0d1117] dark:border-[#493529] text-[#a8978b] group-hover:bg-[#ff963e] group-hover:text-white transition-colors">
                    <GithubIcon size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#a8978b] block font-bold">CODE REPOSITORY</span>
                    <span className="text-[#231a14] dark:text-[#fffaf5] text-xs font-semibold">github.com/warcraft433</span>
                  </div>
                </a>
              )}

              {/* LeetCode */}
              {socials.leetcode && (
                <a
                  href={socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl border border-[#e7d6c8] bg-white hover:border-[#ff963e]/50 hover:bg-[#fcf7f1] dark:border-[#493529] dark:bg-[#1b1715] dark:hover:border-[#ff963e]/50 dark:hover:bg-[#261c16] transition-all duration-300 group shadow-sm"
                >
                  <div className="p-2 rounded bg-[#fcf7f1] border border-[#e7d6c8] dark:bg-[#0d1117] dark:border-[#493529] text-[#ff963e] group-hover:bg-[#ff963e] group-hover:text-white transition-colors">
                    <Trophy size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#a8978b] block font-bold">PROBLEM SOLVING</span>
                    <span className="text-[#231a14] dark:text-[#fffaf5] text-xs font-semibold">leetcode.com/u/warcarft433</span>
                  </div>
                </a>
              )}
            </div>

          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="p-6 md:p-8 rounded-2xl border border-[#e7d6c8] bg-white dark:border-[#493529] dark:bg-[#1b1715] space-y-4 shadow-md">
              <div className="text-xs text-[#a8978b] font-mono pb-2 border-b border-[#e7d6c8] dark:border-[#493529] mb-2 font-bold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff963e]" />
                RECIPROCAL ROUTING CONTACT PORT
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="name" className="text-[10px] font-mono text-[#655043] dark:text-[#c8bcb3] block uppercase font-bold">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e7d6c8] bg-white text-[#231a14] font-sans text-sm focus:outline-none focus:border-[#ff963e] dark:border-[#493529] dark:bg-[#0d1117] dark:text-[#fffaf5] dark:focus:border-[#ffc16b] transition-all placeholder:text-[#a8978b]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="email" className="text-[10px] font-mono text-[#655043] dark:text-[#c8bcb3] block uppercase font-bold">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e7d6c8] bg-white text-[#231a14] font-sans text-sm focus:outline-none focus:border-[#ff963e] dark:border-[#493529] dark:bg-[#0d1117] dark:text-[#fffaf5] dark:focus:border-[#ffc16b] transition-all placeholder:text-[#a8978b]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="message" className="text-[10px] font-mono text-[#655043] dark:text-[#c8bcb3] block uppercase font-bold">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Describe your project or role details..."
                  className="w-full px-3 py-2.5 rounded-lg border border-[#e7d6c8] bg-white text-[#231a14] font-sans text-sm focus:outline-none focus:border-[#ff963e] dark:border-[#493529] dark:bg-[#0d1117] dark:text-[#fffaf5] dark:focus:border-[#ffc16b] transition-all resize-none placeholder:text-[#a8978b]"
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="w-full py-3 rounded-lg bg-[#ff963e] hover:bg-[#ffad63] text-black font-mono text-xs font-bold tracking-wider transition-all flex items-center justify-center gap-2 disabled:bg-[#ff963e]/60 shadow-md shadow-[#ff963e]/25 hover:shadow-[#ffc16b]/30"
              >
                {submitted ? (
                  <>COMMS ROUTED SUCCESSFUL</>
                ) : (
                  <>
                    <Send size={12} />
                    TRANSMIT DISPATCH VIA EMAIL
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

        {/* Final CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 p-8 md:p-12 rounded-2xl border border-[#e7d6c8] bg-white dark:border-[#493529] dark:bg-[#1b1715] relative overflow-hidden group text-center space-y-6 shadow-md dark:shadow-2xl"
        >
          {/* Dual Red & Blue ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-gradient-to-r from-[#ff963e]/10 to-[#ffc16b]/10 rounded-full blur-[100px] pointer-events-none group-hover:scale-110 transition-transform duration-700" />
          
          <div className="space-y-2 z-10 relative">
            <h3 className="text-xl md:text-2xl font-mono text-[#ff963e] font-bold">Have a project or opportunity?</h3>
            <p className="text-2xl md:text-4xl font-bold font-display text-[#231a14] dark:text-[#fffaf5] max-w-2xl mx-auto tracking-tight">
              Let's build something meaningful.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center items-center pt-2 z-10 relative">
            {/* View Projects */}
            <button
              onClick={() => handleScrollTo('#projects')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#ff963e] hover:bg-[#ffad63] text-black font-bold text-sm transition-all shadow-md shadow-[#ff963e]/25 hover:-translate-y-0.5 active:translate-y-0"
            >
              View Projects
              <ArrowRight size={16} />
            </button>

            {/* Open Resume */}
            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-[#e7d6c8] hover:border-[#ffc16b]/50 hover:text-[#ffc16b] text-[#231a14] dark:bg-[#0d1117] dark:border-[#493529] dark:hover:border-[#ffc16b]/50 dark:hover:text-[#ffc16b] dark:text-[#fffaf5] font-bold text-sm transition-all shadow-sm"
            >
              <FileText size={16} className="text-[#ffc16b]" />
              Open Resume
            </button>

            {/* Direct Connect */}
            <a
              href={socials.email}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-transparent border border-transparent text-[#655043] hover:text-[#ff963e] dark:text-[#a8978b] dark:hover:text-[#ffc16b] font-bold text-sm transition-all"
            >
              Get In Touch
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
