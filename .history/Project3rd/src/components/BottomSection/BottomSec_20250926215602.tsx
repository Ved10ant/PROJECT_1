// import bottomsecimg1 from "../../assets/Images/bottomsec.png";
// import bottomsecimg2 from "../../assets/Images/bottomsecimg2.png";
import productImg from "../../assets/Images/bottomsecimg3.png";

const BottomSec = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4  rounded-3xl relative overflow-hidden">
      {/* Centered Card */}
      <div className="relative w-[350px] mx-auto">
        <span>GET READY FOR</span>

        <div className="relative z-10 mx-auto rounded-[32px] w-[350px] sm:w-[300px] md:w-[520px] overflow-hidden shadow-xl  bg-gray-200 flex flex-col items-center justify-center pt-12 pb-8 px-8">
          <img
            src={productImg}
            alt="Product"
            className="w-72 md:w-100 rounded-2xl "
          />
        </div>

        <span className="absolute top-10 left-8 text-6xl font-extrabold text-white opacity-80">
          {" "}NEXT WORKOUT
        </span>
      </div>
    </section>
  );
};

export default BottomSec;
