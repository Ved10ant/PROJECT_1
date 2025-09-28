import productImg from "../../assets/Images/bottomsecimg3.png";

const BottomSec = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden flex justify-center items-center bg-gray-200">
      {/* Top moving text (right to left) */}
      <div className="absolute top-10 flex w-full overflow-hidden">
        <div className="moveAni flex whitespace-nowrap text-9xl font-bold">
          <h1 className="mx-4">GET READY FOR YOUR NEXT WORKOUT</h1>
          <h1 className="mx-4">GET READY FOR YOUR NEXT WORKOUT</h1>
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

      {/* Bottom moving text (left to right) */}
      <div className="absolute bottom-10 flex w-full overflow-hidden">
        <div className="moveAnirev flex whitespace-nowrap text-9xl font-bold">
          <h1 className="mx-4">GET READY FOR YOUR NEXT WORKOUT</h1>
          <h1 className="mx-4">GET READY FOR YOUR NEXT WORKOUT</h1>
        </div>
      </div>
    </div>
  );
};

export default BottomSec;
