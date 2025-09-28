import productImg from "../../assets/Images/bottomsecimg3.png";
import "./BottomSec.css"; // External CSS for animations

const BottomSec = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden flex justify-center items-center bg-gray-200">
      {/* Top moving text */}
      <div className="absolute top-10 w-full">
        <div className="moveAni flex text-[4rem] font-bold whitespace-nowrap opacity-20 tracking-widest">
          <h1 className="px-10">GET READY FOR YOUR NEXT WORKOUT</h1>
          <h1 className="px-10">GET READY FOR YOUR NEXT WORKOUT</h1>
        </div>
      </div>

      {/* Main Product Image Card */}
      <div className="relative z-10 rounded-3xl overflow-hidden shadow-xl">
        <img
          src={productImg}
          alt="Product"
          className="w-[320px] md:w-[400px] object-contain"
        />
      </div>

      {/* Bottom moving text */}
      <div className="absolute bottom-10 w-full">
        <div className="moveAnirev flex text-[4rem] font-bold whitespace-nowrap opacity-20 tracking-widest">
          <h1 className="px-10">GET READY FOR YOUR NEXT WORKOUT</h1>
          <h1 className="px-10">GET READY FOR YOUR NEXT WORKOUT</h1>
        </div>
      </div>
    </div>
  );
};

export default BottomSec;
