import React, { useState, useEffect } from "react";
import {
  Navbar as HeroNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link,
  Button,
} from "@heroui/react";
import { } from "react-router-dom";
import { Menu, X, Github, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../lib/utils";
import { PROFILE } from "../data";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const { theme, setTheme } = useTheme();

  // Handle active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => document.getElementById(link.href.substring(1)));
      const scrollPosition = window.scrollY + 100; // Offset for navbar height

      const currentSection = sections.find((section, index) => {
        if (!section) return false;
        const nextSection = sections[index + 1];
        if (nextSection) {
          return scrollPosition >= section.offsetTop && scrollPosition < nextSection.offsetTop;
        }
        return scrollPosition >= section.offsetTop;
      });

      if (currentSection && currentSection.id !== activeSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeSection]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
        <HeroNavbar
          position="static"
          className={cn(
            "rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl shadow-lg shadow-zinc-500/5 dark:shadow-violet-500/5",
            "max-w-5xl w-full mx-auto py-1 px-2 transition-all duration-300",
            "h-14 sm:h-16"
          )}
          classNames={{ 
            wrapper: "px-2 sm:px-4 h-full w-full max-w-none" 
          }}
        >
          <NavbarContent>
             <Button
                as={Link}
                href={PROFILE.github}
                variant="light"
                isIconOnly
                aria-label="GitHub Profile"
                target="_blank"
                className="hidden sm:flex text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 rounded-full"
              >
                <Github size={20} />
              </Button>
          </NavbarContent>

          <NavbarContent className="hidden sm:flex gap-1" justify="center">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <NavbarItem key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className={cn(
                      "relative px-4 py-1.5 text-sm font-medium transition-colors rounded-full",
                      isActive ? "bg-violet-600 text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                    )}
                  >
                    <span className="relative z-10">{link.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="pill-nav"
                        className="absolute inset-0 text-zinc-600 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/10 rounded-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </a>
                </NavbarItem>
              );
            })}
          </NavbarContent>

          <NavbarContent justify="end">
            <NavbarItem className="flex gap-2">
              <Button
                isIconOnly
                variant="light"
                className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 rounded-full"
                onPress={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
              >
                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              </Button>
 
              <Button
                isIconOnly
                variant="light"
                className="sm:hidden text-zinc-600 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/10 rounded-full"
                onPress={() => setIsMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={24} />
              </Button>
            </NavbarItem>
          </NavbarContent>
        </HeroNavbar>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] sm:hidden"
            />
            <motion.nav
              initial={{ y: "-100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-20 left-4 right-4 bg-white/95 dark:bg-zinc-900/95 border border-zinc-200 dark:border-white/10 rounded-3xl z-[70] p-6 sm:hidden shadow-2xl shadow-zinc-500/20 dark:shadow-black/50 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500" />
              
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-bold text-zinc-900 dark:text-white tracking-tight">Menu</span>
                <Button
                  isIconOnly
                  variant="light"
                  onPress={() => setIsMenuOpen(false)}
                  className="rounded-full text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5"
                >
                  <X size={20} />
                </Button>
              </div>
              
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.substring(1);
                  return (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        onClick={(e) => scrollToSection(e, link.href)}
                        className={cn(
                          "flex items-center justify-between w-full p-3 rounded-xl transition-all",
                          isActive
                            ? "bg-violet-100 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 font-medium"
                            : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-zinc-200"
                        )}
                      >
                        {link.name}
                        {isActive && (
                          <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              
              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-white/5 flex gap-4">
                <Button
                  as={Link}
                  href={PROFILE.github}
                  className="w-full bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-200 font-medium hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-xl"
                  startContent={<Github size={18} />}
                  target="_blank"
                >
                  GitHub
                </Button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
