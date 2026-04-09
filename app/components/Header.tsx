"use client";

import { useState } from "react";
import { Leaf, Github, Coffee } from "lucide-react";
import CoffeeModal from "./CoffeeModal";

export default function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-3rem)] max-w-4xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-full py-3 px-6 zen-shadow transition-all duration-500">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 group-hover:bg-green-100 dark:group-hover:bg-green-800/40 transition-colors">
              <Leaf size={20} strokeWidth={2} className="group-hover:-rotate-12 transition-transform duration-500" />
            </div>
            <span className="font-medium text-xl tracking-wide text-gray-700 dark:text-gray-200">
              ZenCommit
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-600 dark:hover:text-gray-300 transition-all"
              aria-label="GitHub Repository"
            >
              <Github size={18} strokeWidth={2} />
            </a>
            
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-green-300 dark:hover:border-green-700 hover:text-green-600 dark:hover:text-green-400 font-medium text-sm transition-all active:scale-95"
            >
              <Coffee size={16} strokeWidth={2} />
              <span>Support</span>
            </button>
          </div>
        </div>
      </header>

      <CoffeeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
