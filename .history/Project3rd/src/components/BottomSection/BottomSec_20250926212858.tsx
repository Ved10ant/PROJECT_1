import bottomsecimg1 from "../../assets/Images/bottomsec.png";
// import bottomsecimg2 from "../../assets/Images/bottomsecimg2.png";
// import bottomsecimg3 from "../../assets/Images/bottomsecimg3.png";
const BottomSec = () => {
  return (
    <div className="flex flex-col items-center">
      <div className="justify-center items-center">

      <div className="topText">BEE READY FOR</div>
      <div className="middleImage w-70">
        <img src={bottomsecimg1} alt="" />
      </div>
      <div className="bottomText">YOUR NEXT WORKOUT</div>
      </div>
    </div>
  );
};

export default BottomSec;
