import React from "react";
import leftImage from "../../assets/Images/populerWears1.jpg"; // replace with your correct image paths
import rightImage from "../../assets/Images/populerWears2.jpg";

const PopularWearSection: React.FC = () => (
  <section className="min-h-screen px-8 py-8 bg-gradient-to-b from-[#deeef7] via-[#f2f7fa] to-white rounded-3xl flex flex-col">
    {/* Header Area */}
    <div className="flex justify-between items-center mb-8 w-full">
      <div>
        <h2 className="font-extrabold text-[2.75rem] md:text-5xl tracking-tight leading-none">
          TOP WORKOUT GEAR FOR <br /> PEAK PERFORMANCE!
        </h2>
      </div>
      <div>
        <span className="text-gray-600 text-sm max-w-xs block text-right pr-2 pt-2">
          Discover the best of our collection, designed to power your workouts
          all year round
        </span>
      </div>
    </div>

    {/* Cards Container */}
    <div className="flex flex-col md:flex-row gap-8 w-full justify-center">
      {/* Left Card */}
      <div className="flex-1 rounded-2xl bg-gradient-to-b from-neutral-800 via-neutral-600 to-neutral-400 flex items-end min-h-[540px] relative shadow-lg overflow-hidden">
        <img
          src={leftImage}
          alt="Workout Gear Model"
          className="absolute left-0 bottom-0 w-full h-full object-cover object-bottom z-0 opacity-95"
        />
        <div className="relative z-10 p-8 flex flex-col h-full justify-between">
          <div>
            <span className="absolute top-5 right-6 text-xs text-gray-400 tracking-wider">
              01/WINTER <br /> 2025
            </span>
            <h3 className="font-extrabold text-white text-4xl mb-2 leading-tight tracking-tight drop-shadow-lg">
              TOP WORKOUT <br />
              GEAR FOR <br />
              PEAK <br />
              <span className="text-gray-300">PERFORMA</span>
              <span className="text-white">NICE!</span>
            </h3>
          </div>
          <button className="mt-10 py-2 px-4 border border-white/30 rounded-full bg-white/10 text-white text-xs tracking-wide font-semibold backdrop-blur-sm hover:bg-white/20 transition-all w-fit">
            &#11044; TOP SELLING GEAR
          </button>
        </div>
      </div>

      {/* Right Card */}
      <div className="flex-1 rounded-2xl bg-gradient-to-b from-neutral-700 via-neutral-900 to-neutral-700 flex items-end min-h-[540px] relative shadow-lg overflow-hidden">
        <img
          src={rightImage}
          alt="Workout Gear Model"
          className="absolute left-0 bottom-0 w-full h-full object-cover object-bottom opacity-95"
        />
        <div className="relative z-10 p-8 flex flex-col h-full justify-between">
          <div>
            <span className="absolute top-5 right-6 text-xs text-gray-400 tracking-wider">
              02/SUMMER <br /> 2025
            </span>
            <h3 className="font-extrabold text-[#bfc7d5] text-3xl mb-2 leading-tight tracking-tight drop-shadow-lg">
              <span className="text-white/80 block">LATEST STYLES AND</span>
              INNOVATIONS <br />
              IN WORKOUT <br />
              GEAR.
            </h3>
          </div>
          <button className="mt-10 py-2 px-4 border border-white/30 rounded-full bg-white/10 text-white text-xs tracking-wide font-semibold backdrop-blur-sm hover:bg-white/20 transition-all w-fit">
            &#11044; NEW ARRIVAL
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default PopularWearSection;
