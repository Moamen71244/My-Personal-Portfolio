import React from "react";
import { Button } from "@heroui/react";
import { ArrowDown, Github, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { PROFILE } from "../data";

export default function Hero() {
  return (
    <section 
      id="about" 
      className="relative min-h-screen flex items-center justify-center pt-20 pb-10 lg:pt-24 lg:pb-12 overflow-hidden bg-white dark:bg-zinc-950"
      aria-label="Introduction"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-zinc-800/10 rounded-full blur-[120px]" />
      </div>

      <div className="container px-4 mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        
        {/* Text Content */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 text-xs font-medium tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
              OPEN TO WORK
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tighter text-zinc-900 dark:text-white leading-[1.1]">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-zinc-200">
                {PROFILE.name}
              </span>
            </h1>
            
            <h2 className="text-lg sm:text-2xl text-zinc-600 dark:text-zinc-400 font-light tracking-tight">
              {PROFILE.role}
            </h2>
          </div>

          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-lg">
            {PROFILE.bio}
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2">
            <Button
              as="a"
              href="#projects"
              size="lg"
              className="font-semibold rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white shadow-lg shadow-violet-500/25 active:scale-95 transition-all duration-200"
              endContent={<ArrowDown size={18} />}
            >
              View Projects
            </Button>
            
            <div className="flex gap-3">
              <Button
                as="a"
                href={PROFILE.github}
                target="_blank"
                variant="bordered"
                size="lg"
                isIconOnly
                aria-label="GitHub Profile"
                className="border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/50 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:border-violet-500/50 active:scale-95 transition-all duration-200"
              >
                <Github size={20} />
              </Button>
              <Button
                as="a"
                href={PROFILE.resume}
                download="Moamen_Ahmed_Resume.pdf"
                variant="bordered"
                size="lg"
                aria-label="Download Resume"
                className="border-zinc-200 dark:border-zinc-800 bg-zinc-100/50 dark:bg-zinc-900/50 rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:border-fuchsia-500/50 active:scale-95 transition-all duration-200 px-6 font-medium"
                endContent={<FileText size={18} />}
              >
                Resume
              </Button>
            </div>
          </div>
        </motion.article>

        {/* Visual Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end relative"
        >
          <div className="relative w-64 h-64 md:w-96 md:h-96 group">
             {/* Abstract Decorators */}
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-violet-500/20 rounded-full blur-2xl animate-pulse delay-700"></div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-fuchsia-500/20 rounded-full blur-2xl animate-pulse"></div>

            <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/20 to-fuchsia-500/20 rounded-[2rem] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-70"></div>
            <div className="relative w-full h-full rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/80 backdrop-blur-xl shadow-2xl flex items-center justify-center transform group-hover:-translate-y-2 transition-transform duration-500">
              <img 
                src="/MyPhoto2.jpg" 
                alt={`${PROFILE.name} - ${PROFILE.role}`}
                className="object-cover transform translate-y-[13%] opacity-95 group-hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-zinc-600"
      >
        
      </motion.div>
    </section>
  );
}
