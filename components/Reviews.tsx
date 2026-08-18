'use client';

const f1Details = [
  {
    stat: "1,050 HP",
    publication: "Power Unit",
    quote: '"1.6L turbocharged V6 engine coupled with MGU-K and MGU-H energy recovery systems achieving over 50% thermal efficiency."',
    author: "Scuderia Power Division"
  },
  {
    stat: "1.80s",
    publication: "Pit Stop",
    quote: '"Sub-2 second wheel changes executed by 20 synchronized mechanics under extreme pit lane pressures."',
    author: "Pit Crew Operations"
  },
  {
    stat: "352 KM/H",
    publication: "Telemetry",
    quote: '"DRS rear-wing slot-gap opening reduces aerodynamic drag to propel the car down long straights."',
    author: "Aero & Telemetry"
  },
  {
    stat: "5.2 G",
    publication: "Cornering",
    quote: '"Ground effect tunnels and front wing vortex generators press the car into high-speed corners like Eau Rouge."',
    author: "Chassis Dynamics"
  },
  {
    stat: "2.4s",
    publication: "Launch Control",
    quote: '"Instant electric torque vectoring seamlessly delivers relentless launch momentum off the grid start."',
    author: "Race Telemetry"
  },
  {
    stat: "15,000",
    publication: "Engine Limit",
    quote: '"Ultra high-revving internal combustion powertrain engineered with lightweight titanium and carbon alloys."',
    author: "Powertrain Specs"
  }
];

export default function Reviews() {
  // Doubled list for seamless 100% infinite ribbon marquee loop
  const displayDetails = [...f1Details, ...f1Details];

  return (
    <section className="py-24 overflow-hidden bg-black text-white relative">
      <h2 className="font-racing text-4xl md:text-6xl tracking-tight text-center mb-16 text-white">
        Scuderia<sup className="text-xl md:text-2xl font-bold text-[rgb(231,0,11)] align-super ml-0.5 not-italic">3D</sup> Telemetry
      </h2>

      {/* Infinite Ribbon Container */}
      <div className="relative w-full overflow-hidden flex select-none py-4">
        
        {/* Left & Right Subtle Fade Overlays for Ribbon Polish */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />

        {/* Ribbon Marquee Track */}
        <div className="flex gap-6 animate-ribbon-flow hover:[animation-play-state:paused] shrink-0">
          {displayDetails.map((item, idx) => (
            <div 
              key={idx} 
              className="min-w-[320px] md:min-w-[420px] h-[360px] bg-brand-card border border-brand-border rounded-2xl p-8 flex flex-col justify-between shrink-0 hover:border-[rgb(231,0,11)]/60 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <span className="text-5xl font-medium tracking-tighter text-white group-hover:text-[rgb(231,0,11)] transition-colors duration-300">
                  {item.stat}
                </span>
                <span className="text-lg font-bold tracking-tight text-white group-hover:text-[rgb(231,0,11)] transition-colors duration-300">
                  {item.publication}
                </span>
              </div>
              
              <div>
                <p className="text-lg leading-snug font-medium text-zinc-300 mb-4 group-hover:text-white transition-colors duration-300">
                  {item.quote}
                </p>
                <p className="text-sm text-zinc-500 group-hover:text-[rgb(231,0,11)]/80 transition-colors duration-300">
                  - {item.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Infinite Ribbon Animation CSS */}
      <style jsx>{`
        @keyframes ribbonFlow {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-ribbon-flow {
          animation: ribbonFlow 32s linear infinite;
        }
      `}</style>
    </section>
  );
}
