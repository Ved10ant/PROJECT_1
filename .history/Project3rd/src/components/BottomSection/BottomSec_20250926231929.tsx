// import bottomsecimg1 from "../../assets/Images/bottomsec.png";
// import bottomsecimg2 from "../../assets/Images/bottomsecimg2.png";
import productImg from "../../assets/Images/bottomsecimg3.png";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

const BottomSec = () => {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(
        textRef.current,
        { x: "100vw" },
        {
          x: "-100vw",
          duration: 9,
          repeat: -1,
          ease: "linear",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 30%",
            end: "bottom 40%",
            toggleActions: "play reverse play reverse",
            scrub: 1,
          },
        }
      );
    }
  }, []);
  return (
    <div className="overflow-hidden w-full bg-gray-100 min-h-screen px-8 py-8 m-4 bg-gray-200 rounded-3xl flex flex-col">
      <div
        ref={textRef}
        className="inline-block whitespace-nowrap font-bold text-6xl "
      >
        This sentence slides from one side to the other forever!
      </div>
    </div>
  );
};

export default BottomSec;
