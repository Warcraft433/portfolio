import { ArrowUpRight, FileText, MapPin } from 'lucide-react';

export function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <section id="home" className="pt-[73px]">
      <div className="lookout">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-2 font-semibold uppercase tracking-[.2em] text-xs sm:text-sm text-[#ffab59]">
            <MapPin size={17} /> Bengaluru, India
          </div>
          <h1>Adarsh <span>A</span></h1>
          <p>Java Full Stack Developer</p>
          <div className="flex gap-3 flex-wrap mt-8">
            <a href="#projects">View projects <ArrowUpRight size={18}/></a>
            <button onClick={onOpenResume}><FileText size={16}/> Résumé</button>
          </div>
        </div>
      </div>
    </section>
  );
}
