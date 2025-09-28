// import bottomsecimg1 from "../../assets/Images/bottomsec.png";
// import bottomsecimg2 from "../../assets/Images/bottomsecimg2.png";
import productImg from "../../assets/Images/bottomsecimg3.png";

const BottomSec = () => {
  return (
    <div className=" w-full min-h-screen overflow-hidden justify-center items-center bg-gray-200  flex">
      <div className="absolute flex">
        <div className="moveAni flex overflow-hidden text-2xl whitespace-nowrap">
          <h1>GET READY FOR YOUR NEXT WORKOUT</h1>
          <h1>GET READY FOR YOUR NEXT WORKOUT</h1>
        </div>
      </div>
      <div className="w-300">
        <img src={productImg} alt="" />
      </div>
      <div className="absolute flex overflow-hidden ">
        <div className="moveAnirev flex overflow-hidden text-2xl whitespace-nowrap">
          <h1>GET READY FOR YOUR NEXT WORKOUT</h1>
          <h1>GET READY FOR YOUR NEXT WORKOUT</h1>
        </div>
      </div>
    </div>
  );
};

export default BottomSec;
