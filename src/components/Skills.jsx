import React from "react";
import { Badge } from "./ui/badge";
import { SKILLS } from "../data";

export default function Skills() {


  return (
    <section id="skills" className="py-16 min-h-screen flex flex-col justify-center lg:py-24 bg-white dark:bg-zinc-950 border-y border-zinc-200 dark:border-zinc-900/50" aria-label="Technical Skills">
      <div className="container mx-auto px-4 mb-10 lg:mb-16 text-center">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
            Technical <span className="text-violet-600 dark:text-violet-500">Expertise</span>
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base">Tools and technologies I use to bring ideas to life.</p>
      </div>
      

      
      {/* Category Grid */}
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {SKILLS.map((category) => (
            <article key={category.category} className="p-8 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50 dark:bg-zinc-900/20 hover:bg-zinc-100 dark:hover:bg-zinc-900/40 transition-colors duration-300">
                <h3 className="text-lg font-semibold mb-6 text-zinc-800 dark:text-zinc-200 border-b border-zinc-200 dark:border-zinc-800 pb-2 inline-block">
                    {category.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                    {category.items.map(item => (
                        <Badge 
                            key={item} 
                            variant="secondary" 
                            className="bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-white hover:bg-violet-600 dark:hover:bg-violet-600/20 hover:border-violet-500/50 border border-zinc-200 dark:border-transparent transition-all duration-300 px-3 py-1 text-sm font-normal"
                        >
                            {item}
                        </Badge>
                    ))}
                </div>
            </article>
        ))}
      </div>
    </section>
  );
}
