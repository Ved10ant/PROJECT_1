// import bottomsecimg1 from "../../assets/Images/bottomsec.png";
// import bottomsecimg2 from "../../assets/Images/bottomsecimg2.png";
import productImg from "../../assets/Images/bottomsecimg3.png";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

const BottomSec = () => {
  const textRef1 = useRef<HTMLDivElement>(null);
  const textRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef1.current) {
      gsap.fromTo(
        textRef1.current,
        { x: "-100vw" },
        { x: "100vw", duration: 10, repeat: -1, ease: "linear" }
      );
    }
    if (textRef12.current) {
      gsap.fromTo(
        textRef1.current,
        { x: "-100vw" },
        { x: "100vw", duration: 10, repeat: -1, ease: "linear" }
      );
    }
  }, []);
  return (
    <div className="overflow-hidden w-full min-h-screen px-8 py-8 m-4 bg-gray-200 rounded-3xl flex flex-col">
      <div
        ref={textRef1}
        className="inline-block whitespace-nowrap font-bold text-6xl "
      >
        This sentence slides from one side to the other forever!
      </div>  
      <div
        ref={textRef2}
        className="inline-block whitespace-nowrap font-bold text-6xl "
      >
        This sentence slides from one side to the other forever!
      </div>  
    </div>
  );
};

export default BottomSec;
