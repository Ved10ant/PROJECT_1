// import bottomsecimg1 from "../../assets/Images/bottomsec.png";
// import bottomsecimg2 from "../../assets/Images/bottomsecimg2.png";
import productImg from "../../assets/Images/bottomsecimg3.png";

const BottomSec = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4  rounded-3xl relative overflow-hidden">
      {/* Centered Card */}
      <div className="">
        <div>
          <h1>GET READY FOR</h1>
        </div>

        <div className="relative w-[350px] mx-auto">
          <img
            src={productImg}
            alt="Model"
            className="w-full h-auto rounded-2xl"
          />
          <span className="absolute top-10 left-8 text-6xl font-extrabold  opacity-80">
            YOUR NEX
          </span>
        </div>

        <div>
          <h1> YOUR NEXT WORKOUT</h1>
        </div>
      </div>
    </section>
  );
};

export default BottomSec;
