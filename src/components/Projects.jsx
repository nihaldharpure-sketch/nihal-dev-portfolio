import React, { useState, useMemo } from 'react';
import { featuredProjects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import { 
  Search, 
  Code2, 
  Github, 
  ExternalLink, 
  Layers, 
  ArrowRight, 
  Sparkles, 
  Filter, 
  SlidersHorizontal 
} from 'lucide-react';

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', 'Java & Spring Boot', 'Enterprise & Full-Stack', 'AI & Automation', 'Frontend & Web'];

  // Filter logic
  const filteredProjects = useMemo(() => {
    return featuredProjects.filter((project) => {
      const matchesSearch = 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (project.tagline && project.tagline.toLowerCase().includes(searchQuery.toLowerCase())) ||
        project.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.stack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchesSearch) return false;

      if (selectedCategory === 'All') return true;
      if (selectedCategory === 'Java & Spring Boot') {
        return (
          project.category.toLowerCase().includes('java') ||
          project.stack.some(t => t.toLowerCase().includes('java') || t.toLowerCase().includes('spring'))
        );
      }
      if (selectedCategory === 'Enterprise & Full-Stack') {
        return (
          project.category.toLowerCase().includes('enterprise') || 
          project.category.toLowerCase().includes('full-stack') ||
          project.stack.some(t => t.toLowerCase().includes('php') || t.toLowerCase().includes('mysql'))
        );
      }
      if (selectedCategory === 'AI & Automation') {
        return (
          project.category.toLowerCase().includes('ai') ||
          project.category.toLowerCase().includes('automation') ||
          project.stack.some(t => t.toLowerCase().includes('ai') || t.toLowerCase().includes('automation'))
        );
      }
      if (selectedCategory === 'Frontend & Web') {
        return (
          project.category.toLowerCase().includes('frontend') ||
          project.category.toLowerCase().includes('web') ||
          project.stack.some(t => 
            t.toLowerCase().includes('javascript') || 
            t.toLowerCase().includes('react') || 
            t.toLowerCase().includes('css') || 
            t.toLowerCase().includes('html')
          )
        );
      }
      return true;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyber-cyan/30 text-xs font-mono text-cyan-300">
            <Code2 className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>// FEATURED ARCHITECTURES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engineered <span className="gradient-text-cyan-violet">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Production-grade enterprise architectures, Java backends, full-stack systems, and modern responsive web applications.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="glass-card rounded-2xl p-4 sm:p-5 mb-10 border border-slate-800 space-y-4">
          <div className="flex flex-col md:flex-row items-center gap-4 justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by keyword, Java, Spring, React..."
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-slate-900/80 border border-slate-700/80 text-white placeholder-slate-400 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-cyber-cyan/20 to-cyber-violet/20 text-cyber-cyan border border-cyber-cyan/40 shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40 border border-transparent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Featured Projects 3x3 Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="glass-card rounded-2xl overflow-hidden border border-slate-800 hover:border-cyber-cyan/50 transition-all duration-300 flex flex-col group relative hover:shadow-lg hover:shadow-cyan-950/20"
              >
                {/* Visual Header / Thumbnail */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-midnight-950/80">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/30 to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-3.5 left-3.5">
                    <span className="px-2.5 py-1 rounded-full glass-panel border border-cyber-cyan/30 text-[11px] font-mono text-cyan-300 font-semibold shadow-md backdrop-blur-md">
                      {project.badge || project.category}
                    </span>
                  </div>

                  {/* Quick Action Overlay */}
                  <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl glass-panel text-cyan-300 hover:text-white border border-cyber-cyan/50 hover:border-cyber-cyan bg-cyan-950/60 transition-all shadow-md"
                        aria-label={`${project.title} Live Demo`}
                        title="Live Demo"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl glass-panel text-slate-300 hover:text-cyber-cyan border border-slate-700/60 hover:border-cyber-cyan transition-all"
                      aria-label={`${project.title} GitHub Repository`}
                      title="GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyber-cyan transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-300/80 font-medium line-clamp-1">
                      {project.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-0.5 line-clamp-2">
                      {project.summary}
                    </p>
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="space-y-1.5 py-2 border-t border-slate-800/80">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Key Capabilities:</span>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {project.features?.slice(0, 2).map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan mt-1.5 flex-shrink-0" />
                          <span className="line-clamp-1">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-900 border border-slate-800 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-900/60 border border-slate-800/60 text-slate-400">
                        +{project.stack.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyber-cyan hover:text-cyan-300 transition-colors group-hover:underline"
                    >
                      <span>Explore Architecture</span>
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                    </button>

                    <div className="flex items-center gap-2.5">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-cyan-300 hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live</span>
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="glass-card rounded-2xl p-12 text-center border border-slate-800 space-y-3">
            <SlidersHorizontal className="w-8 h-8 text-slate-500 mx-auto" />
            <h3 className="text-base font-bold text-white">No projects found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              No projects matched "{searchQuery}" under the category "{selectedCategory}". Try clearing your filters or search term.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-2 px-4 py-2 rounded-xl text-xs font-medium text-cyber-cyan bg-cyan-950/40 border border-cyber-cyan/40"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Project Detail Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
}
