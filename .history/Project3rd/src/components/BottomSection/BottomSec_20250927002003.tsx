import React from "react";

// Mock product image - replace with your actual image
const productImg =
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop";

const BottomSec = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden flex justify-center items-center bg-gray-200">
      {/* Top moving text */}
      <div className="absolute top-10 w-full overflow-hidden">
        <div className="flex animate-slide-right whitespace-nowrap text-6xl md:text-9xl font-bold text-gray-800">
          <div className="flex shrink-0">
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
            <h1 className="pr-20">GET READY FOR YOUR NEXT WORKOUT</h1>
          </div>
        </div>
      </div>

      {/* Main Product Image Card */}
      <div className="relative z-10 rounded-3xl overflow-hidden shadow-xl bg-white p-4">
        <img
          src={productImg}
          alt="Product"
          className="w-[320px] md:w-[400px] h-[320px] md:h-[400px] object-cover rounded-2xl"
        />
      </div>

      {/* Bottom moving text */}
      <div className="absolute bottom-10 w-full overflow-hidden">
        <div className="flex animate-slide-left whitespace-nowrap text-5xl md:text-8xl font-bold text-gray-600">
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
