// import bottomsecimg1 from "../../assets/Images/bottomsec.png";
// import bottomsecimg2 from "../../assets/Images/bottomsecimg2.png";
import bottomsecimg3 from "../../assets/Images/bottomsecimg3.png";
const BottomSec = () => {
  return (
    <div className="flex flex-col mt-20 bg-gray-100  w-150 h-150 rounded-2xl justify-center items-center">
      <div className="middleImage w-120">
        {" "}
        <div className="topText">BEE READY FOR</div>
        <img src={bottomsecimg3} alt="" />{" "}
        <div className="bottomText">YOUR NEXT WORKOUT</div>
      </div>
    </div>
  );
};

export default BottomSec;
