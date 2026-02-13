import React from "react";
import { EXPERIENCE } from "../data";
import { Card, CardBody } from "@heroui/react";
import { GraduationCap } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-16 min-h-screen flex items-center justify-center lg:py-24 bg-white dark:bg-zinc-950" aria-label="Education & Experience">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-10 lg:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
                Education & <span className="text-violet-600 dark:text-violet-500">Journey</span>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base">My academic background and professional milestones.</p>
        </div>
        
        <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-4 md:ml-8 pl-8 md:pl-12 space-y-12">
            {EXPERIENCE.map((item) => (
                <div key={item.id} className="relative group">
                    {/* Timeline Dot */}
                    <div className="absolute -left-[41px] md:-left-[57px] top-0 p-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-full group-hover:border-violet-600 dark:group-hover:border-violet-500 group-hover:text-violet-600 dark:group-hover:text-violet-500 text-zinc-400 dark:text-zinc-500 transition-colors duration-300 z-10">
                        <GraduationCap size={20} />
                    </div>
                    
                    <article className="bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/50 p-6 rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300">
                        <header className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                            <div>
                                <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{item.role}</h3>
                                <h4 className="text-violet-600 dark:text-violet-400 font-medium">{item.company}</h4>
                            </div>
                            <span className="inline-block px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                                {item.period}
                            </span>
                        </header>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm md:text-base">
                            {item.description}
                        </p>
                    </article>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
