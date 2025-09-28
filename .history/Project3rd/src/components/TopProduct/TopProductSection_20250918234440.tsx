import popularWears1 from "../../assets/Images/populerWears1.jpg";
import popularWears2 from "../../assets/Images/popularWears2.jpg";
const TopProductSection = () => {
  return (
    <main className="overflow-hidden">
      <div className="h-screen rounded-3xl overflow-hidden mt-3 mr-3 ml-3 mb-3 bg-gray-200">
        <div className="fontSection flex justify-between px-5 py-5">
          <h1 className="text-4xl font-extrabold pr-20 pl-10 pt-7">
            TOP WORKOUT WEAR'S FOR PEAK WORKOUT!!
          </h1>
          <h5 className="text-sm text-right">
            Discover the best of your collection, designed to power your workout
            all year round{" "}
          </h5>
        </div>
        <div className="imageSection flex" >
            <div className="image1">
                <img src={popularWears1} alt="" />
            </div>
            <div className="image2">
                <img src={popularWears2 } alt=""  />
            </div>
        </div>
      </div>
    </main>
  );
};

export default TopProductSection;
