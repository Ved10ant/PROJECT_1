import leftImage from "../../assets/Images/populerWears1.jpg";
import rightImage from "../../assets/Images/popularWears2.jpg";
import SplitText from "gsap/SplitText";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(SplitText);

const TopProductSection = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const wordRef = useRef<HTMLSpanElement>(null);
  const targetWords = [
    "PERFORMANCE!",
    "STRENGTH!",
    "MINDSET!",
    "ENDURANCE!",
    "FOCUS!",
  ];

  // useEffect(() => {
  //   if (headingRef.current) {
  //     const split = new SplitText(headingRef.current, { type: "words" });
  //     gsap.from(split.words, {
  //       y: 50,
  //       opacity: 0,
  //       stagger: 0.09,
  //       duration: 0.9,
  //       ease: "elastic.inOut(1,1)",
  //     });
  //   }
  // }, []);
  useEffect(() => {
    const changeWord = () => {
      if (!wordRef.current) return;
      gsap.to(wordRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          setCurrentIdx((prev) => (prev + 1) % targetWords.length);
        },
      });
    };

    const intervalId = window.setInterval(changeWord, 2500); // adjust timing
    return () => window.clearInterval(intervalId);
  }, []);

  // animate IN when index changes
  useEffect(() => {
    if (!wordRef.current) return;
    gsap.fromTo(
      wordRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
    );

    return () => {
      gsap.killTweensOf(wordRef.current);
    };
  }, [currentIdx]);

  return (
    <section className="min-h-screen px-8 py-8 m-4 bg-gray-200 rounded-3xl flex flex-col">
      {/* Header Area */}
      <div className="flex justify-between items-center mb-8 w-full">
        <div>
          <h2 className="font-extrabold text-4xl md:text-5xl lg:text-3xl leading-tight">
            TOP WORKOUT GEAR FOR <br />
            PEAK{" "}
            <span
              ref={wordRef}
              className="inline-block text-blue-700 transition-all"
              style={{ minWidth: 120, display: "inline-block" }}
            >
              {targetWords[currentIdx]}
            </span>
          </h2>
        </div>
        <div>
          <span className="text-gray-600 text-sm max-w-xs block text-right pr-2 ">
            Discover the best of our collection, designed to power your workouts
            all year round
          </span>
        </div>
      </div>

      {/* Cards Container */}
      <div className="flex  md:flex-row gap-8 w-full justify-center">
        {/* Left Card */}
        <div className=" rounded-4xl bg-black flex items-end w-140 min-h-[540px] relative shadow-lg overflow-hidden">
          <img
            src={leftImage}
            alt="Workout Gear Model"
            className="absolute left-0 bottom-0 w-full h-full object-cover z-0 opacity-95"
          />
          <div className="relative z-10 p-8 flex flex-col h-full justify-between">
            <div className="mr-35">
              <span className="absolute top-5 right-6 text-xs text-black tracking-wider">
                01/WINTER <br /> 2025
              </span>
              <h3 className=" font-extrabold text-white text-3xl py-3 mt-2  leading-tight tracking-tight drop-shadow-lg">
                TOP WORKOUT <br />
                GEAR FOR <br />
                PE
                <span className="text-gray-300">AK</span> <br />
                <span className="text-gray-300">PERFORMANICE!!</span>
              </h3>
            </div>
            <button className="mt-10 py-2 px-4 border-3 border-white/30 rounded-full bg-white/10 text-white text-xs tracking-wide font-semibold backdrop-blur-sm hover:bg-white/20 transition-all w-fit">
              &#11044; TOP SELLING GEAR
            </button>
          </div>
        </div>

        {/* Right Card */}
        <div className="flex-1 rounded-4xl bg-black flex items-end min-h-[540px] relative shadow-lg overflow-hidden">
          <img
            src={rightImage}
            alt="Workout Gear Model"
            className="absolute left-0 bottom-0 w-200 h-full object-cover  opacity-95"
          />
          <div className="relative z-10 p-8 flex flex-col h-full justify-between">
            <div className="mr-80">
              <span className=" absolute top-5 right-6 text-xs text-black tracking-wider">
                02/SUMMER <br /> 2025
              </span>
              <h3 className="font-extrabold text-white  text-3xl mb-2 leading-tight tracking-tight drop-shadow-lg">
                <span className="text-gray-300"> LATEST</span>
                <span className="text-gray-400"> STYLE AND</span>
                <br />
                <span className="text-gray-400">INNOVATIONS</span> <br />
                IN WORKOUT <br />
                GEAR.
              </h3>
            </div>
            <button className="mt-10 py-2 px-4 border-3 border-white/30 rounded-full bg-white/10 text-white text-xs tracking-wide font-semibold backdrop-blur-sm hover:bg-white/20 transition-all w-fit">
              &#11044; NEW ARRIVAL
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopProductSection;
