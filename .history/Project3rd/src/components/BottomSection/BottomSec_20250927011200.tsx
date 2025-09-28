import productImg1 from "../../assets/Images/bottomsec.png";
import productImg3 from "../../assets/Images/bottomsecimg3.png";
import { useEffect, useState } from "react";

const BottomSec = () => {
  const images = [productImg1, productImg3];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden flex justify-center rounded-2xl px-8 py-10 mt-10 mr-3 ml-3 bg-gray-300 items-center ">
      <div className="absolute right-0 top-30 w-250 overflow-hidden">
        <div className="flex animate-slide-right whitespace-nowrap text-8xl ">
          <div className="flex shrink-0 pb-10">
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
          </div>
        </div>
        <div className="flex justify-between text-2xl font-bold mt-4 px-4">
          <h3>ACCESSORIES</h3>
          <h3>FALL/Winter</h3>
        </div>
      </div>

      <div className="relative z-10 rounded-3xl overflow-hidden ">
        <img
          src={images[currentImageIndex]}
          alt="Product"
          className="w-[320px] md:w-[500px] h-[320px] md:h-[500px] object-cover rounded-2xl"
        />
      </div>

      <div className="absolute left-0 bottom-30 w-250 overflow-hidden">
        <div className="flex animate-slide-left whitespace-nowrap text-8xl ">
          <div className="flex shrink-0">
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomSec;
