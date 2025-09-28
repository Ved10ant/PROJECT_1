// import bottomsecimg1 from "../../assets/Images/bottomsec.png";
import bottomsecimg2 from "../../assets/Images/bottomsecimg2.png";
// import bottomsecimg3 from "../../assets/Images/bottomsecimg3.png";
const BottomSec = () => {
  return (
    <div className="flex flex-col mt-20 bg-gradient-to-b from-gray-900 to-gray-300  w-300 h-90 rounded-2xl   items-center">
      <div className="topText">BEE READY FOR</div>
      <div className="middleImage w-70">
        <img src={bottomsecimg2} alt="" />
      </div>
      <div className="bottomText">YOUR NEXT WORKOUT</div>
    </div>
  );
};

export default BottomSec;
