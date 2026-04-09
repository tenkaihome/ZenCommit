"use client";

import { useEffect } from "react";
import { X, ExternalLink, Sun } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

interface CoffeeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CoffeeModal({ isOpen, onClose }: CoffeeModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const donateLink = "https://buymeacoffee.com/0xejebduoo";

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white/40 dark:bg-black/40 backdrop-blur-md p-4 transition-opacity duration-500 animate-in fade-in"
    >
      <div 
        className="relative w-full max-w-sm rounded-[2.5rem] bg-white dark:bg-gray-800 zen-shadow overflow-hidden transition-transform duration-500 animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-6 top-6 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-50 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors"
          aria-label="Close modal"
        >
          <X size={24} strokeWidth={1.5} />
        </button>

        <div className="p-10 flex flex-col items-center">
          <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 text-green-500 dark:text-green-400 rounded-full flex items-center justify-center mb-8 border border-green-100 dark:border-green-800/30">
            <Sun size={36} strokeWidth={1.5} className="animate-spin-slow" />
          </div>
          
          <h2 className="text-2xl font-medium text-center text-gray-800 dark:text-gray-100 mb-2 tracking-wide">
            Cultivate Joy
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-center text-sm mb-10 leading-relaxed max-w-[200px]">
            If this tool brings peace to your workflow, consider a gentle donation.
          </p>

          <div className="bg-white p-5 rounded-[2rem] border border-gray-100 dark:border-gray-700 mb-10 zen-shadow">
            <QRCodeSVG
              value={donateLink}
              size={180}
              bgColor={"#ffffff"}
              fgColor={"#2f855a"}
              level={"H"}
              includeMargin={false}
            />
          </div>

          <a
            href={donateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 px-6 bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-800/50 rounded-full flex items-center justify-center gap-3 transition-colors active:scale-95 group"
          >
            <span className="font-medium tracking-wide">Buy me a coffee</span>
            <ExternalLink size={18} strokeWidth={1.5} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  );
}
