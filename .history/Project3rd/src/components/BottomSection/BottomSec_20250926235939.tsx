// import bottomsecimg1 from "../../assets/Images/bottomsec.png";
// import bottomsecimg2 from "../../assets/Images/bottomsecimg2.png";
import productImg from "../../assets/Images/bottomsecimg3.png";

const BottomSec = () => {
  return (
    <div className="relative w-full min-h-screen flex justify-center items-center bg-gray-200 overflow-hidden px-6">
      {/* Sliding text - moving right */}
      <div className="absolute top-0 left-0 w-full flex overflow-hidden">
        <div className="moveAni flex whitespace-nowrap text-2xl font-bold px-4">
          <h1 className="mx-4">GET READY FOR YOUR NEXT WORKOUT</h1>
          <h1 className="mx-4">GET READY FOR YOUR NEXT WORKOUT</h1>
        </div>
      </div>

      {/* Center product image */}
      <div className="relative z-10 w-[300px] mx-8">
        <img src={productImg} alt="Product" className="w-full h-auto" />
      </div>

      {/* Sliding text - moving left */}
      <div className="absolute bottom-0 left-0 w-full flex overflow-hidden">
        <div className="moveAnirev flex whitespace-nowrap text-2xl font-bold px-4">
          <h1 className="mx-4">GET READY FOR YOUR NEXT WORKOUT</h1>
          <h1 className="mx-4">GET READY FOR YOUR NEXT WORKOUT</h1>
        </div>
      </div>
    </div>
  );
};

export default BottomSec;
