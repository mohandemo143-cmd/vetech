"use client";

import React from "react";

export function CompanyTextSlider({
  // Default array of random/example company names
  companies = [
   
  ],
  speed = 40,
  direction = "left",
  pauseOnHover = true,
  className = "",
}) {
  // We duplicate the array to create a seamless infinite loop
  const duplicatedCompanies = [...companies, ...companies, ...companies];

  return (
    <div
      className={`relative w-full overflow-hidden bg-secondary/50 py-10 border-y border-border ${className}`}
    >
      {/* Scoped styles for the marquee animation. 
        This guarantees it works out-of-the-box without editing your CSS files 
      */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes text-marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-33.3333%); }
          }
          .animate-text-marquee {
            animation: text-marquee var(--speed) linear infinite;
          }
          .animate-text-marquee[data-direction="right"] {
            animation-direction: reverse;
          }
          .pause-on-hover:hover .animate-text-marquee {
            animation-play-state: paused;
          }
        `
      }} />

      {/* Blur Edges for a fading effect */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-secondary/80 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-secondary/80 to-transparent z-10" />

      {/* Marquee Track Container */}
      <div 
        className={`flex ${pauseOnHover ? "pause-on-hover" : ""}`}
        style={{ "--speed": `${speed}s` }}
      >
        <div
          className="flex w-max animate-text-marquee items-center"
          data-direction={direction}
        >
          {duplicatedCompanies.map((company, index) => (
            <div
              key={index}
              className="flex items-center justify-center px-8 md:px-12"
            >
              <span className="text-2xl md:text-3xl font-display font-bold text-charcoal/30 hover:text-brand-red transition-colors duration-300 whitespace-nowrap cursor-default">
                {company}
              </span>
              {/* Optional: A dot separator between names */}
              <span className="ml-16 md:ml-24 h-2 w-2 rounded-full bg-brand-red/20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}