import leftImage from "../../assets/Images/populerWears1.jpg";
import rightImage from "../../assets/Images/popularWears2.jpg";
import SplitText from "gsap/SplitText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);

const TopProductSection = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const wordRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const image1headingref = useRef<HTMLDivElement>(null);
  const image2headingref = useRef<HTMLDivElement>(null);
  const date1ref = useRef<HTMLDivElement>(null);
  const date2ref = useRef<HTMLDivElement>(null);
  const image1ref = useRef<HTMLDivElement>(null);
  const image2ref = useRef<HTMLDivElement>(null);
  const btn1ref = useRef<HTMLButtonElement>(null);
  const btn2ref = useRef<HTMLButtonElement>(null);
  const paraRef = useRef<HTMLSpanElement>(null);

  const targetWords = [
    "PERFORMANCE!!",
    "STRENGTH!!",
    "MINDSET!!",
    "ENDURANCE!!",
    "FOCUS!!",
  ];

  //Heading Effect
  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1 });

    const changeWord = () => {
      gsap.to(wordRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.3,
        onComplete: () => {
          setCurrentIdx((prev) => (prev + 1) % targetWords.length);
          gsap.fromTo(
            wordRef.current,
            { opacity: 0, y: -20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.04,
              ease: "sine.inOut",
              scrollTrigger: {
                trigger: headingRef.current,
                start: "top 30%", // Animates when heading enters viewport
                toggleActions: "play reverse play reverse",
              },
            }
          );
        },
      });
    };

    const interval = setInterval(changeWord, 2000);

    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    if (headingRef.current) {
      const split = new SplitText(headingRef.current, { type: "words" });
      gsap.from(split.words, {
        y: 10,
        opacity: 0,
        stagger: 0.09,
        duration: 0.9,
        ease: "elastic.out(1,0.5)",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 40%",
          toggleActions: "play reverse play reverse",
        },
      });
    }

    gsap.fromTo(
      image1headingref.current,
      { opacity: 0, y: 90 },
      {
        delay: 0.3,
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: image1headingref.current,
          start: "top 70%",
          toggleActions: "play reverse play reverse",
        },
      }
    );

    gsap.fromTo(
      image2headingref.current,
      { opacity: 0, y: 90 },
      {
        delay: 0.3,
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: image2headingref.current,
          start: "top 70%",
          toggleActions: "play reverse play reverse",
        },
      }
    );

    gsap.fromTo(
      date1ref.current,
      { opacity: 0, y: 20 },
      {
        duration: 1,
        y: 0,
        opacity: 1,
        delay: 1.2,
        scrollTrigger: {
          trigger: date1ref.current,
          start: "top 90%",
          toggleActions: "play reverse play reverse",
        },
      }
    );
    useEffect(() => {
      // HEADER and PARAGRAPH
      if (headingRef.current && paraRef.current) {
        const mainHeadingSplit = new SplitText(headingRef.current, {
          type: "words",
        });

        const headerTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 60%",
            toggleActions: "play reverse play reverse",
          },
        });

        headerTimeline
          .from(mainHeadingSplit.words, {
            y: 10,
            opacity: 0,
            stagger: 0.09,
            duration: 0.9,
            ease: "elastic.out(1,0.5)",
          })
          .from(
            paraRef.current,
            {
              y: 35,
              opacity: 0,
              duration: 0.5,
              ease: "power2.out",
            },
            "-=0.5"
          );
      }

      // LEFT CARD TIMELINE - image, date, title, button
      if (
        image1ref.current &&
        date1ref.current &&
        image1headingref.current &&
        btn1ref.current
      ) {
        const leftCardTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: image1ref.current,
            start: "top 85%",
            toggleActions: "play reverse play reverse",
          },
        });
        leftCardTimeline
          .fromTo(
            image1ref.current,
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }
          )
          .fromTo(
            date1ref.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
            "-=0.2"
          )
          .fromTo(
            image1headingref.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
            "-=0.2"
          )
          .fromTo(
            btn1ref.current,
            { opacity: 0, scale: 0.7 },
            { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.4)" },
            "-=0.2"
          );
      }

      // RIGHT CARD TIMELINE - image, date, title, button
      if (
        image2ref.current &&
        date2ref.current &&
        image2headingref.current &&
        btn2ref.current
      ) {
        const rightCardTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: image2ref.current,
            start: "top 85%",
            toggleActions: "play reverse play reverse",
          },
        });
        rightCardTimeline
          .fromTo(
            image2ref.current,
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }
          )
          .fromTo(
            date2ref.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
            "-=0.2"
          )
          .fromTo(
            image2headingref.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
            "-=0.2"
          )
          .fromTo(
            btn2ref.current,
            { opacity: 0, scale: 0.7 },
            { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.4)" },
            "-=0.2"
          );
      }
    }, []);
  }, []);
  return (
    <section className="min-h-screen px-8 py-8 m-4 bg-gray-200 rounded-3xl flex flex-col">
      {/* Header Area */}
      <div className="flex justify-between items-center mb-8 w-full">
        <div>
          <h2
            ref={headingRef}
            className="font-extrabold text-4xl md:text-5xl lg:text-3xl leading-tight"
          >
            TOP WORKOUT GEAR FOR <br />
            PEAK{" "}
            <span
              ref={wordRef}
              className="inline-block text-gray-600 transition-all"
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
              <span
                ref={date1ref}
                className="absolute top-5 right-6 text-xs text-black tracking-wider"
              >
                01/WINTER <br /> 2025
              </span>
              <h3
                ref={image1headingref}
                className="font-extrabold text-white text-3xl py-3 mt-2  leading-tight tracking-tight drop-shadow-lg"
              >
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
              <span
                ref={date2ref}
                className=" absolute top-5 right-6 text-xs text-black tracking-wider"
              >
                02/SUMMER <br /> 2025
              </span>
              <h3
                ref={image2headingref}
                className="font-extrabold text-white  text-3xl mt-5 leading-tight tracking-tight drop-shadow-lg"
              >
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
