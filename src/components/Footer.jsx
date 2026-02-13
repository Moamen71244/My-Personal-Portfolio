import React from "react";

export default function Footer() {
  return (
    <footer className="py-8 text-center text-zinc-500 dark:text-zinc-500 text-sm border-t border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950">
      <p>&copy; {new Date().getFullYear()} Built with React, HeroUI & Tailwind.</p>
    </footer>
  );
}
