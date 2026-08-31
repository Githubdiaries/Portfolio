import React from "react";
import { motion } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Globe, 
  Layers, 
  Terminal, 
  Trophy, 
  ArrowRight,
  MapPin,
  FileText
} from "lucide-react";

// --- Types ---
interface Project {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  rotation: number;
}

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  rotation: number;
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    title: "My Creta",
    description: "An interactive automotive showcase and digital configuration web platform for the Creta SUV, featuring model specifications, trim exploration, and dynamic UI.",
    tags: ["React", "JavaScript", "Automotive", "Web App", "UI/UX"],
    github: "https://github.com/Githubdiaries/my-creta",
    live: "https://my-creta.onrender.com/",
    rotation: -1,
  },
  {
    title: "Sola",
    description: "A GIS-based solar site discovery platform that helps identify suitable locations for solar energy planning.",
    tags: ["TypeScript", "React", "GIS / mapping", "CSS"],
    github: "https://github.com/Githubdiaries/Sola",
    live: "https://solaa.vercel.app/",
    rotation: 1.2,
  },
  {
    title: "Ctrl-F",
    description: "A lifelong personal memory search engine ('Ctrl+F for your brain') to capture, index, and instantly search information.",
    tags: ["Python", "Search Engine", "FastAPI", "AI"],
    github: "https://github.com/Githubdiaries/Ctrl-F",
    live: "https://ctrl-f.ai.studio/",
    rotation: -0.8,
  },
  {
    title: "Indica",
    description: "A real-time AI voice agent that integrates Sarvam STT/TTS, Gemini, WebSocket, and RAG.",
    tags: ["Python", "JavaScript/TypeScript", "WebSocket", "Gemini", "Sarvam", "RAG"],
    github: "https://github.com/Githubdiaries/Indica",
    live: "https://indica-zekz.onrender.com/",
    rotation: -0.5,
  },
  {
    title: "Hamp-Forca",
    description: "A forecasting project for gift hamper demand using market data and prediction workflows.",
    tags: ["Python", "Forecasting", "Machine Learning"],
    github: "https://github.com/Githubdiaries/hamp-forca",
    rotation: 1,
  },
  {
    title: "Kernel-Eye",
    description: "A real-time system monitoring solution using Grafana and Node Exporter with one-command deployment.",
    tags: ["DevOps", "Monitoring", "Grafana", "Node Exporter"],
    github: "https://github.com/Githubdiaries/Kernel-Eye",
    rotation: 1.2,
  }
];

const EXPERIENCES: Experience[] = [
  {
    role: "Intern",
    company: "SCTIMST",
    period: "Mar 2026 – Present",
    description: "Worked on TTE Development.",
    rotation: 1,
  },
  {
    role: "Open-Source Contributor",
    company: "GirlScript Summer of Code",
    period: "Sep 2025 – Oct 2025",
    description: "Contributed to open-source projects through GirlScript Summer of Code.",
    rotation: -1.2,
  }
];

const SKILLS = [
  { name: "Java", icon: <Code2 className="w-4 h-4" /> },
  { name: "Python", icon: <Terminal className="w-4 h-4" /> },
  { name: "TypeScript", icon: <Code2 className="w-4 h-4" /> },
  { name: "React", icon: <Globe className="w-4 h-4" /> },
  { name: "HTML", icon: <Globe className="w-4 h-4" /> },
  { name: "CSS", icon: <Layers className="w-4 h-4" /> },
  { name: "OpenCV", icon: <Cpu className="w-4 h-4" /> },
  { name: "Electron", icon: <Terminal className="w-4 h-4" /> },
  { name: "Git", icon: <Code2 className="w-4 h-4" /> },
  { name: "Docker", icon: <Layers className="w-4 h-4" /> },
  { name: "Figma", icon: <Layers className="w-4 h-4" /> },
];

interface Milestone {
  title: string;
  subtitle: string;
  date: string;
  description: string;
}

const MILESTONES: Milestone[] = [
  {
    title: "India AI Impact",
    subtitle: "AiByHer",
    date: "2025",
    description: "Cleared Round 1 of AiByHer, a pre-event of the India AI Summit, from 791 applications. Also received an invitation to attend the India AI Summit.",
  },
  {
    title: "AIWS",
    subtitle: "All India Women Start-a-thon",
    date: "2025",
    description: "Selected from 10,000+ registrations after advancing through 3 rounds of selection.",
  },
  {
    title: "KSUM",
    subtitle: "WE Start",
    date: "2026",
    description: "Selected for WE Start, a 3-month idea development program under KSUM, designed to take ideas from ideation to MVP for women founders across India.",
  }
];

// --- Components ---

const SleekCard: React.FC<{ children: React.ReactNode, className?: string, onClick?: () => void }> = ({ children, className = "", onClick }) => (
  <div 
    onClick={onClick}
    className={`sleek-card ${onClick ? 'cursor-pointer hover:shadow-md hover:border-google-gray-300 transition-all' : ''} ${className}`}
  >
    {children}
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-google-gray-50 text-google-gray-900 font-sans py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-6 space-y-20 md:space-y-28">
        
        {/* --- Header --- */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[48px] md:text-[64px] font-display font-bold tracking-[-0.04em] leading-[0.9] text-google-gray-900"
            >
              Aksa Susan Abraham
            </motion.h1>
            <p className="text-[16px] md:text-[18px] font-medium text-google-gray-700 max-w-md">
              A student and developer who loves building web apps and exploring AI.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-google-blue">
              <MapPin className="w-3.5 h-3.5" />
              <span>Kerala, India</span>
            </div>
            <div className="flex items-center gap-2">
              <a href="https://github.com/Githubdiaries" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white border border-google-gray-200 rounded-xl hover:border-google-gray-300 hover:text-google-blue transition-all shadow-xs" title="GitHub Profile">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/aksa-susan-abraham/" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white border border-google-gray-200 rounded-xl hover:border-google-gray-300 hover:text-google-blue transition-all shadow-xs" title="LinkedIn Profile">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:aksasusan1904@gmail.com" className="p-2.5 bg-white border border-google-gray-200 rounded-xl hover:border-google-gray-300 hover:text-google-blue transition-all shadow-xs" title="Email Aksa">
                <Mail className="w-5 h-5" />
              </a>
              <a 
                href="https://www.canva.com/design/DAG20rKewK4/3o2B04a_m69Y71mQO3vW1A/view?utm_content=DAG20rKewK4&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=he195724128" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 bg-white border border-google-gray-200 rounded-xl hover:border-google-gray-300 hover:text-google-blue transition-all shadow-xs" 
                title="View Resume"
              >
                <FileText className="w-5 h-5" />
              </a>
            </div>
          </div>
        </header>

        {/* --- Intro --- */}
        <section className="max-w-3xl">
          <p className="text-[28px] md:text-[36px] font-display font-medium leading-[1.2] tracking-[-0.02em] text-google-gray-900">
            I enjoy writing clean code, learning new tools, and <span className="text-google-blue">building simple solutions</span> for everyday problems.
          </p>
        </section>

        {/* --- Skills --- */}
        <section className="space-y-6">
          <h2 className="label-caps">Core Stack</h2>
          <div className="flex flex-wrap gap-3">
            {SKILLS.map(skill => (
              <span key={skill.name} className="flex items-center gap-2.5 px-5 py-2.5 bg-white rounded-2xl text-[13px] font-bold border border-google-gray-200 shadow-xs text-google-gray-700 hover:border-google-blue/30 transition-colors">
                <span className="text-google-blue">{skill.icon}</span>
                {skill.name}
              </span>
            ))}
          </div>
        </section>

        {/* --- Projects --- */}
        <section className="space-y-8">
          <div className="flex justify-between items-end">
            <h2 className="label-caps">Works</h2>
            <a href="https://github.com/Githubdiaries" target="_blank" rel="noopener noreferrer" className="text-[11px] font-bold text-google-blue hover:no-underline flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((project) => (
              <SleekCard 
                key={project.title}
                onClick={() => {
                  const url = project.live || project.github;
                  if (url) window.open(url, "_blank", "noopener,noreferrer");
                }}
              >
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="figma-text-heading">{project.title}</h3>
                      <div className="flex gap-2">
                        {project.github && (
                          <a 
                            href={project.github} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            onClick={(e) => e.stopPropagation()}
                            className="text-google-gray-700 hover:text-google-blue transition-colors p-0.5 rounded"
                            title="View GitHub Repository"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="figma-text-body mb-5">{project.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold px-2 py-1 bg-google-gray-100 text-google-gray-700 rounded-lg uppercase tracking-tight">{tag}</span>
                    ))}
                  </div>
                </div>
              </SleekCard>
            ))}
          </div>
        </section>

        {/* --- Experience --- */}
        <section className="space-y-8">
          <h2 className="label-caps">Experience</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERIENCES.map((exp) => (
              <SleekCard key={exp.company}>
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="text-[11px] font-bold text-google-blue bg-google-blue/5 px-2 py-1 rounded-md uppercase tracking-widest">{exp.period}</span>
                  </div>
                  <div>
                    <h3 className="figma-text-heading text-lg">{exp.role}</h3>
                    <p className="text-[14px] font-bold text-google-gray-700 mt-1">{exp.company}</p>
                  </div>
                  <p className="figma-text-body">{exp.description}</p>
                </div>
              </SleekCard>
            ))}
          </div>
        </section>

        {/* --- Milestones --- */}
        <section id="milestones" className="space-y-8">
          <div className="flex justify-between items-end">
            <h2 className="label-caps">Milestones</h2>
            <a 
              href="https://canva.link/vt0vbtffj2a218v"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold text-google-blue hover:underline flex items-center gap-1 cursor-pointer"
            >
              More <ArrowRight className="w-3 h-3" />
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 pb-4">
            {MILESTONES.map((milestone) => (
              <SleekCard key={milestone.title}>
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="p-2 bg-google-blue/5 rounded-lg text-google-blue">
                      <Trophy className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-google-gray-700 bg-google-gray-100 px-2 py-1 rounded-md uppercase tracking-wider">
                      {milestone.date}
                    </span>
                  </div>
                  <div>
                    <h3 className="figma-text-heading text-base leading-tight">
                      {milestone.title}
                    </h3>
                    <p className="text-[12px] font-medium text-google-gray-700 mt-1">
                      {milestone.subtitle}
                    </p>
                  </div>
                  <p className="figma-text-body text-[13px] leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </SleekCard>
            ))}
          </div>
        </section>

        {/* --- Footer --- */}
        <footer className="pt-12 pb-20 border-t border-google-gray-200 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-bold uppercase tracking-[0.2em] text-google-gray-700 opacity-60">
          <span>© 2026 Aksa Susan Abraham</span>
          <div className="flex gap-10">
            <a 
              href="https://www.canva.com/design/DAG20rKewK4/3o2B04a_m69Y71mQO3vW1A/view?utm_content=DAG20rKewK4&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=he195724128" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-google-blue transition-colors uppercase"
            >
              Resume
            </a>
          </div>
        </footer>

      </div>
    </div>
  );
}

