import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#E4DCD0] bg-[#F4EFE6]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[13.5px] text-[#736D63]">
          © 2026 {PROFILE.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="text-[#4F4B45] hover:text-[#B85035] transition-colors"
          >
            <Github className="w-4 h-4 stroke-[1.8]" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="text-[#4F4B45] hover:text-[#B85035] transition-colors"
          >
            <Linkedin className="w-4 h-4 stroke-[1.8]" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Dhivagar D"
            className="text-[#4F4B45] hover:text-[#B85035] transition-colors"
          >
            <Mail className="w-4 h-4 stroke-[1.8]" />
          </a>
          <span className="h-4 w-px bg-[#CEC4B5]" aria-hidden="true" />
          <a
            href="#home"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[#4F4B45] hover:text-[#B85035] transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
