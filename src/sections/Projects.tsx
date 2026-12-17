import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, GitFork, Star, Activity, Radio, RefreshCw } from 'lucide-react';
import { GithubIcon } from '../components/Icons';
import { portfolioData, type Project } from '../data/portfolio';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

interface RealtimeRepo {
  name: string;
  desc: string;
  lang: string;
  stars: number;
  forks: number;
  url: string;
}

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

const githubUsername = "warcraft433";

// Fallback repos in case of API rate limit
const defaultRepos: RealtimeRepo[] = [
  {
    name: "WorkSphere",
    desc: "Enterprise workforce management and resource planning backend system built with Java, Spring Boot and PostgreSQL.",
    lang: "Java",
    stars: 0,
    forks: 0,
    url: "https://github.com/Warcraft433/WorkSphere"
  },
  {
    name: "AI_3D_Printer",
    desc: "AI-assisted 3D printing & computer vision failure detection platform using YOLOv8 and OctoPrint.",
    lang: "Python / JS",
    stars: 0,
    forks: 0,
    url: "https://github.com/Warcraft433/AI_3D_Printer"
  },
  {
    name: "NumberUtilitySystem",
    desc: "A menu-driven Core Java application implementing number utilities and modular arithmetic operations.",
    lang: "Java",
    stars: 0,
    forks: 0,
    url: "https://github.com/Warcraft433/NumberUtilitySystem"
  }
];

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const { projects, socials } = portfolioData;


  const [liveRepos, setLiveRepos] = useState<RealtimeRepo[]>(defaultRepos);
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [totalContributions, setTotalContributions] = useState<number | null>(null);
  const [isLiveSynced, setIsLiveSynced] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  const fetchRealtimeGitHubData = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const cacheBuster = Date.now();

      // 1. Fetch public repos from GitHub API
      const reposPromise = fetch(
        `https://api.github.com/users/${githubUsername}/repos?sort=pushed&direction=desc&per_page=12&_t=${cacheBuster}`,
        { cache: 'no-store' }
      )
        .then(res => (res.ok ? res.json() : Promise.reject(res)))
        .then(data => {
          if (Array.isArray(data) && data.length > 0) {
            const ignoredNames = [githubUsername.toLowerCase(), 'portfolio', 'adarsh.github.io'];
            const formatted: RealtimeRepo[] = data
              .filter((r: any) => !r.fork && !ignoredNames.includes(r.name.toLowerCase()))
              .slice(0, 3)
              .map((r: any) => ({
                name: r.name,
                desc: r.description || (
                  r.name.toLowerCase().includes('worksphere') || r.name.toLowerCase().includes('erp')
                    ? 'Enterprise workforce management and resource planning backend system built with Java, Spring Boot, MySQL.'
                    : r.name.toLowerCase().includes('printer')
                    ? 'AI-assisted computer vision 3D printer failure detection system.'
                    : 'Open source engineering project repository.'
                ),
                lang: r.language || 'Java / Code',
                stars: r.stargazers_count || 0,
                forks: r.forks_count || 0,
                url: r.html_url
              }));
            return formatted.length > 0 ? formatted : defaultRepos;
          }
          return defaultRepos;
        })
        .catch(() => defaultRepos);

      // 2. Fetch public contribution matrix
      const contributionsPromise = fetch(
        `https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=last&_t=${cacheBuster}`,
        { cache: 'no-store' }
      )
        .then(res => (res.ok ? res.json() : Promise.reject(res)))
        .then(data => {
          if (data && Array.isArray(data.contributions)) {
            const rawDays: any[] = data.contributions;
            const recentDays = rawDays.slice(-77); // ~11 weeks
            const formatted: ContributionDay[] = recentDays.map((d: any) => ({
              date: d.date,
              count: d.count,
              level: d.level
            }));

            const sum = rawDays.reduce((acc: number, curr: any) => acc + (curr.count || 0), 0);
            return { formatted, total: sum };
          }
          throw new Error('Contribution API empty');
        })
        .catch(() => null);

      const [repos, contribData] = await Promise.all([reposPromise, contributionsPromise]);

      setLiveRepos(repos);
      if (contribData && contribData.formatted.length > 0) {
        setContributions(contribData.formatted);
        setTotalContributions(contribData.total);
        setIsLiveSynced(true);
      } else {
        setIsLiveSynced(false);
      }
    } catch {
      setLiveRepos(defaultRepos);
      setIsLiveSynced(false);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchRealtimeGitHubData();
  }, [fetchRealtimeGitHubData]);

  const getLevelColorClass = (level: number) => {
    switch (level) {
      case 4:
        return 'bg-[#ff963e] border-[#ff4d66]';
      case 3:
        return 'bg-[#ff963e]/80 border-transparent';
      case 2:
        return 'bg-[#ffc16b]/70 border-transparent';
      case 1:
        return 'bg-[#ffc16b]/30 border-transparent';
      default:
        return 'bg-white dark:bg-[#0d1117] border-[#e7d6c8]/60 dark:border-[#493529]';
    }
  };

  return (
    <section id="projects" className="py-24 border-t border-[#e7d6c8] dark:border-[#493529] bg-[#fffbf6]/40 dark:bg-[#0d1117]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-left mb-12">
          <span className="text-xs text-[#ff963e] font-mono font-bold uppercase tracking-wider">03 // PROJECTS</span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-[#231a14] dark:text-[#fffaf5] mt-1">Selected work</h2>
          <div className="h-0.5 w-12 bg-[#ff963e] mt-2 shadow-[0_0_8px_rgba(255,150,62,0.5)]" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map(project => (
            <button aria-label={`View ${project.title}`} key={project.id} className="work-card" onClick={() => onSelectProject(project)}>
              <img loading="lazy" src={project.imageUrl} alt={project.imageAlt} />
              <div className="p-5 sm:p-7">
                <h3 className="flex justify-between items-center text-xl sm:text-2xl font-bold">
                  {project.title}<ArrowUpRight aria-hidden="true" />
                </h3>
                <p className="mt-2">{project.description}</p>
                <span className="block mt-5 font-semibold text-sm">{project.technologies.slice(0,3).join(' · ')}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Real-Time GitHub Activity & Telemetry Module */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 p-6 sm:p-7 rounded-2xl border border-[#e7d6c8] bg-white dark:border-[#493529] dark:bg-[#1b1715] shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#e7d6c8] dark:border-[#493529]">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-[#fcf7f1] dark:bg-[#0d1117] border border-[#e7d6c8] dark:border-[#493529] text-[#231a14] dark:text-[#fffaf5]">
                <GithubIcon size={16} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-lg font-bold font-display text-[#231a14] dark:text-[#fffaf5]">
                    Open Source Repositories & Real-Time Activity
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ff963e]/12 border border-[#ff963e]/35 text-[9px] font-mono text-[#ff963e] font-bold">
                    <Radio size={10} className="text-[#ff963e]" />
                    LIVE SYNC
                  </span>
                </div>
                <span className="text-xs font-mono text-[#a8978b]">
                  {totalContributions ? `${totalContributions} contributions in the last year • ` : ''}Public activity from @{githubUsername}
                </span>
              </div>
            </div>

            {socials.github && (
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#ff963e] dark:text-[#ffc16b] hover:underline"
              >
                <span>View Full GitHub Profile</span>
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Repositories Mini Cards - Real-time fetched */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {liveRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-[#e7d6c8] bg-[#fffbf6] hover:bg-white hover:border-[#ff963e]/50 dark:border-[#493529] dark:bg-[#0c0d12] dark:hover:bg-[#261c16] dark:hover:border-[#ffc16b]/50 transition-all flex flex-col justify-between group h-36 shadow-none hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-[#231a14] dark:text-[#fffaf5] font-semibold text-xs font-display group-hover:text-[#ff963e] dark:group-hover:text-[#ffc16b] transition-colors">
                      <BookOpen size={12} className="text-[#ff963e] dark:text-[#ffc16b] flex-shrink-0" />
                      <span className="truncate">{repo.name}</span>
                    </div>
                    <p className="text-[11px] text-[#655043] dark:text-[#a8978b] mt-2 line-clamp-2 leading-relaxed">
                      {repo.desc}
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono text-[#a8978b] pt-2 border-t border-[#e7d6c8] dark:border-[#493529]">
                    <span className="truncate max-w-[70px] font-semibold text-[#493529] dark:text-[#e8dcd1]">{repo.lang}</span>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-0.5"><Star size={10} />{repo.stars}</span>
                      <span className="flex items-center gap-0.5"><GitFork size={10} />{repo.forks}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Real-time Commit Activity Heatmap */}
            <div className="lg:col-span-5 p-4 rounded-xl border border-[#e7d6c8] bg-[#fffbf6] dark:border-[#493529] dark:bg-[#0c0d12] flex flex-col justify-between space-y-3 relative">
              <div className="flex items-center justify-between text-xs font-mono font-semibold text-[#493529] dark:text-[#e8dcd1]">
                <span className="flex items-center gap-1.5">
                  <Activity size={12} className="text-[#ff963e]" />
                  GitHub Contribution Activity
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-[#a8978b] font-normal">
                    {isLiveSynced ? 'Live' : isRefreshing ? 'Loading…' : 'Activity unavailable'}
                  </span>
                  <button
                    onClick={() => fetchRealtimeGitHubData()}
                    disabled={isRefreshing}
                    title="Refresh GitHub activity"
                    className="p-1 rounded hover:bg-[#f2e7dd] dark:hover:bg-[#261c16] text-[#a8978b] hover:text-[#231a14] dark:hover:text-[#fffaf5] transition-colors"
                  >
                    <RefreshCw size={11} className={isRefreshing ? 'animate-spin text-[#ffc16b]' : ''} />
                  </button>
                </div>
              </div>

              {/* Grid Matrix with tooltips */}
              <div className="relative overflow-x-auto pb-1">
                {hoveredDay && (
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-[#0d1117] text-[#fffaf5] border border-[#493529] text-[10px] font-mono shadow-md z-30 pointer-events-none whitespace-nowrap">
                    {hoveredDay.count} commit{hoveredDay.count !== 1 ? 's' : ''} on {hoveredDay.date}
                  </div>
                )}

                <div className="grid grid-rows-7 grid-flow-col gap-1 w-fit mx-auto p-2 rounded bg-white dark:bg-[#0d1117] border border-[#e7d6c8] dark:border-[#493529]">
                  {contributions.map((day, idx) => (
                    <div
                      key={day.date || idx}
                      onMouseEnter={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      className={`w-2.5 h-2.5 rounded-sm border ${getLevelColorClass(day.level)} transition-transform duration-150 hover:scale-125 cursor-pointer`}
                      title={`${day.count} contribution(s) on ${day.date}`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center text-[9px] font-mono text-[#a8978b] font-medium">
                <span>Less active</span>
                <div className="flex gap-0.5 items-center">
                  <span className="w-2.5 h-2.5 bg-white dark:bg-[#0d1117] border border-[#e7d6c8] dark:border-[#493529] rounded-sm" />
                  <span className="w-2.5 h-2.5 bg-[#ffc16b]/30 rounded-sm" />
                  <span className="w-2.5 h-2.5 bg-[#ffc16b]/70 rounded-sm" />
                  <span className="w-2.5 h-2.5 bg-[#ff963e]/80 rounded-sm" />
                  <span className="w-2.5 h-2.5 bg-[#ff963e] rounded-sm" />
                </div>
                <span>More active</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
