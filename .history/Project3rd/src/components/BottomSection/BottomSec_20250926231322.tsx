// import bottomsecimg1 from "../../assets/Images/bottomsec.png";
// import bottomsecimg2 from "../../assets/Images/bottomsecimg2.png";
import productImg from "../../assets/Images/bottomsecimg3.png";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const BottomSec = () => {
  c const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(
        textRef.current,
        { x: "100vw" },
        { x: "-100vw", duration: 10, repeat: -1, ease: "linear" }
      );
    }
  }, []);
  return (
    <div className="relative w-full overflow-hidden bg-gray-200 h-14 flex items-center">
      <div
        ref={textRef}
        className="whitespace-nowrap font-extrabold text-3xl text-gray-700"
      >
        This is a continuously sliding banner!
      </div>
    </div>
  );
};

export default BottomSec;
