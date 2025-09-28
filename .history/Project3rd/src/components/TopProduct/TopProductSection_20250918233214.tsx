import popularWears1 from "../../assets/Images/populerWears1.jpg";
import popularWears2 from "../../assets/Images/popularWears2.jpg";
const TopProductSection = () => {
  return (
    <main>
        <div className="fontSection">

        </div>
        <div className="imageSection flex" >
            <div className="image1">
                <img src={popularWears1} alt="" className="w-100" />
            </div>
            <div className="image2">
                <img src={popularWears2 } alt="" className="w-100 object-bottom-right" />
            </div>
        </div>
    </main>
  )
}

export default TopProductSection