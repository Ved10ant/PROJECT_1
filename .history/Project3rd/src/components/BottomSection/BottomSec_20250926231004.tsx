// import bottomsecimg1 from "../../assets/Images/bottomsec.png";
// import bottomsecimg2 from "../../assets/Images/bottomsecimg2.png";
import productImg from "../../assets/Images/bottomsecimg3.png";
import { useEffect, useRef } from "react";

const BottomSec = () => {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(
        textRef.current,
        { x: "100vw" },
        { x: "-100vw", duration: 9, repeat: -1, ease: "linear" }
      );
    }
  }, []);
  return (
    <section className="min-h-screen flex-col flex items-center justify-center px-4  rounded-3xl relative overflow-hidden">
      {/* Centered Card */}
      <div className="relative w-[350px] mx-auto">
        <img
          src={productImg}
          alt="Model"
          className="w-full h-auto rounded-2xl"
        />
        <span className="absolute top-10 left-8 text-6xl font-extrabold  opacity-80">
          YOUR NEXT WORKOUT
        </span>
      </div>
    </section>
  );
};

export default BottomSec;
