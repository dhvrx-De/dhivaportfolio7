import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { DataBackdrop } from './DataBackdrop';
import { Reveal, SectionHeading } from './Reveal';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 md:py-26 surface-warm-band border-t border-[#E4DCD0] overflow-hidden"
    >
      <DataBackdrop variant="about" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <SectionHeading
              title="Let's Connect."
              subtitle="Feel free to reach out for opportunities, collaborations, or conversations around data analytics, software development, and business intelligence."
              className="mb-8"
            />
            <Reveal delay={0.08}>
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold"
              >
                <Mail className="w-4 h-4" />
                <span>Send an Email</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="border-t border-[#E4DCD0] divide-y divide-[#E4DCD0]">
              {/* Email */}
              <div className="py-5 flex items-center justify-between gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 text-[16px] font-medium text-[#171614] hover:text-[#B85035] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#B85035] stroke-[1.8]" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#E4DCD0] px-3 py-1.5 text-[12.5px] font-medium text-[#4F4B45] hover:border-[#171614] hover:text-[#171614] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#4E6E58]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub Profile */}
              <div className="py-5 flex items-center justify-between gap-4">
                <a
                  href={PROFILE.githubProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 text-[16px] font-medium text-[#171614] hover:text-[#B85035] transition-colors"
                >
                  <Github className="w-5 h-5 text-[#171614] stroke-[1.8]" />
                  <span>{PROFILE.githubProfileLabel}</span>
                </a>
                <ArrowUpRight className="w-4 h-4 text-[#736D63]" />
              </div>

              {/* LinkedIn Profile */}
              <div className="py-5 flex items-center justify-between gap-4">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 text-[16px] font-medium text-[#171614] hover:text-[#B85035] transition-colors"
                >
                  <Linkedin className="w-5 h-5 text-[#B87A1E] stroke-[1.8]" />
                  <span>{PROFILE.linkedinLabel}</span>
                </a>
                <ArrowUpRight className="w-4 h-4 text-[#736D63]" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
