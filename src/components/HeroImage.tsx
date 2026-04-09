import React from 'react';

interface HeroImageProps {
  currentMonthDate: Date;
}

// Local path configuration for easy manual replacement in the future
// To replace these with real photos, place them in `public/images/months/` 
// and update the extension below to `.jpg` or `.png`.
const mountainJourney = [
  { img: "/images/months/1.png", quote: "Every mountain top is within reach if you just keep climbing." }, 
  { img: "/images/months/2.png", quote: "It is not the mountain we conquer but ourselves." },
  { img: "/images/months/3.png", quote: "The hardest mountain to climb is the one within." },
  { img: "/images/months/4.png", quote: "He who climbs upon the highest mountains laughs at all tragedies." },
  { img: "/images/months/5.png", quote: "Mountains know secrets we need to learn." }, 
  { img: "/images/months/6.png", quote: "Each fresh peak ascended teaches something." },
  { img: "/images/months/7.png", quote: "Somewhere between the bottom of the climb and the summit is the answer." },
  { img: "/images/months/8.png", quote: "Great things are done when men and mountains meet." },
  { img: "/images/months/9.png", quote: "The summit is what drives us, but the climb itself is what matters." },
  { img: "/images/months/10.png", quote: "You never climb the same mountain twice." },
  { img: "/images/months/11.png", quote: "Getting to the top is optional. Getting down is mandatory." },
  { img: "/images/months/12.png", quote: "The best view comes after the hardest climb." },
];

export const HeroImage: React.FC<HeroImageProps> = ({ currentMonthDate }) => {
  const monthName = currentMonthDate.toLocaleString('en-US', { month: 'long' });
  const year = currentMonthDate.getFullYear();
  const monthIndex = currentMonthDate.getMonth();
  const { img: imageUrl, quote } = mountainJourney[monthIndex];

  return (
    <div className="relative w-full h-64 md:h-80 lg:h-96 overflow-hidden rounded-t-[2rem] bg-zinc-900 group">
      {/* Background Image Loading securely from the public folder */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[2000ms] ease-out group-hover:scale-105"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      
      {/* Dark gradient for text readability regardless of the manual image uploaded */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/50" />

      {/* Blue Geometric Overlay Mask at the bottom mimicking physical reference */}
      <svg 
        className="absolute bottom-0 w-full h-16 md:h-24 lg:h-32 text-white dark:text-zinc-950 preserve-3d drop-shadow-xl z-10" 
        viewBox="0 0 1000 100" 
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,100 L0,50 L300,100 Z" className="text-sky-500" />
        <path d="M300,100 L500,50 L700,100 Z" fill="currentColor" />
        <path d="M700,100 L1000,50 L1000,100 Z" className="text-sky-500" />
      </svg>

      {/* Content overlays */}
      <div className="absolute top-4 left-6 md:top-8 md:left-10 w-2/3 md:w-3/4 z-20">
        <p className="text-white/90 italic font-serif text-xs md:text-md lg:text-lg leading-relaxed drop-shadow-md">
          "{quote}"
        </p>
      </div>

      <div className="absolute bottom-4 right-6 md:bottom-6 md:right-8 text-right z-20 flex flex-col items-end">
        <span className="text-white/90 text-lg md:text-xl lg:text-3xl font-light tracking-[0.2em] mb-1 drop-shadow-md">
          {year}
        </span>
        <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold tracking-widest uppercase drop-shadow-lg">
          {monthName}
        </h1>
      </div>
    </div>
  );
};
