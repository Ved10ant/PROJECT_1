import productImg from  "../../assets/Images/bottomsecimg3.png";

// Mock product image - replace with your actual image

const BottomSec = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden flex justify-center rounded-2xl bg-gray-200 items-center ">
      {/* Top moving text */}
      <div className="absolute right-0 top-30 w-250 overflow-hidden">
        <div className="flex animate-slide-right whitespace-nowrap text-8xl ">
          <div className="flex shrink-0">
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
          </div>
        </div>
      </div>

      {/* Main Product Image Card */}
      <div className="relative z-10 rounded-3xl overflow-hidden bg-transparent p-4">
        <img
          src={productImg}
          alt="Product"
          className="w-[320px] md:w-[400px] h-[320px] md:h-[500px] object-cover rounded-2xl"
        />
      </div>

      {/* Bottom moving text */}
      <div className="absolute left-0  bottom-30 w-full overflow-hidden">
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
