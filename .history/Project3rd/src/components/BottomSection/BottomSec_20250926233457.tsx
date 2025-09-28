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
    if (!textRef.current) return;
    const el = textRef.current;
    const contentWidth = el.scrollWidth / 2;

    gsap.to(el, {
      x: -contentWidth,
      duration: 8,
      ease: "linear",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) =>
          parseFloat(x) % -contentWidth
        ),
      },
    });
  }, []);
  return (
    <div className="overflow-hidden w-full min-h-screen px-8 py-8 m-4 bg-gray-200 rounded-3xl flex flex-col">
      <div className="overflow-hidden w-full bg-gray-100 h-16 flex items-center">
      <div
        ref={textRef}
        className="flex whitespace-nowrap text-2xl font-bold text-gray-800"
        style={{ width: "max-content" }}
      >
        <span className="mx-8">YOUR SLIDING TEXT HERE...</span>
        <span className="mx-8">YOUR SLIDING TEXT HERE...</span>
      </div>
    </div> 
    </div>
  );
};

export default BottomSec;
