import React from "react";
import { Image } from "@heroui/react";
import { ExternalLink, Code, Star, ArrowRight } from "lucide-react";
import { PROJECTS } from "../data";
import { Badge } from "./ui/badge";

export default function Projects() {
  return (
    <section id="projects" className="py-20  lg:py-32 bg-zinc-50 dark:bg-zinc-950 relative overflow-hidden" aria-label="Featured Projects">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center mb-12 lg:mb-20 space-y-4 lg:space-y-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Featured <span className="text-violet-600 dark:text-violet-500">Work</span>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl text-base md:text-lg leading-relaxed font-light">
                A selection of high-impact projects demonstrating proficiency in modern web architecture.
            </p>
        </div>
        
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <li 
                key={project.id} 
                className={`group relative h-full flex flex-col
                    ${project.featured ? 'md:col-span-2 lg:col-span-1' : ''}`
                }
            >
                <article className={`
                    h-full flex flex-col relative
                    bg-white/80 dark:bg-zinc-900/40 backdrop-blur-md
                    border border-zinc-200 dark:border-zinc-800/50 hover:border-zinc-300 dark:hover:border-zinc-700
                    rounded-2xl overflow-hidden
                    shadow-xl shadow-violet-500/5
                    transition-all duration-300 ease-out
                    hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-500/10
                `}>
                    {/* Image Container */}
                    <div className="relative w-full h-64 overflow-hidden">
                        {project.featured && (
                            <div className="absolute top-4 right-4 z-20">
                                <div className="flex items-center gap-1.5 bg-violet-600/90 text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-md uppercase tracking-widest border border-white/10">
                                    <Star size={12} fill="currentColor" /> Featured
                                </div>
                            </div>
                        )}
                        <Image
                            removeWrapper
                            alt={project.title}
                            className="z-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            src={project.image}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-60" />
                    </div>

                    {/* Content */}
                    <div className="p-8 flex flex-col flex-grow">
                        <div className="mb-6 flex-grow">
                            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors mb-3 leading-tight">
                                {project.title}
                            </h3>
                            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed line-clamp-3 font-light">
                                {project.description}
                            </p>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mb-8">
                            {project.tech.map(t => (
                                <Badge 
                                    key={t} 
                                    variant="outline" 
                                    className="bg-zinc-100 dark:bg-zinc-950/50 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 text-[11px] px-3 py-1 rounded-full font-medium tracking-wide"
                                >
                                    {t}
                                </Badge>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-4 mt-auto">
                            <a 
                                href={project.demo} 
                                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-semibold text-sm transition-all duration-300 hover:bg-zinc-800 dark:hover:bg-white active:scale-95 shadow-[0_0_20px_-5px_rgba(0,0,0,0.3)] dark:shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)]"
                            >
                                Live Demo <ExternalLink size={16} />
                            </a>
                        </div>
                    </div>
                </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
