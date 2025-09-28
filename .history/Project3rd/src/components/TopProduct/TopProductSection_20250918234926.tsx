import popularWears1 from "../../assets/Images/populerWears1.jpg";
import popularWears2 from "../../assets/Images/popularWears2.jpg";
const TopProductSection = () => {
  return (
    <main >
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
        <div className="imageSection flex justify-center gap-10" >
            <div className="image1 object-center w-110">
                <img src={popularWears1} alt="" className="rounded-2xl h-10vh"/>
            </div>
            <div className="image1 object-center w-110">
                <img src={popularWears2} alt="" className="rounded-2xl"/>
            </div>
            
        </div>
      </div>
    </main>
  );
};

export default TopProductSection;
