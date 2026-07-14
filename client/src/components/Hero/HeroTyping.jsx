import { TypeAnimation } from "react-type-animation";
import { FaBuilding } from "react-icons/fa";

function HeroTyping() {

  return (
    <>

     <p className="welcome-text">
        Hello, I'm
     </p>

      <h1 className="title">
        DINESH
        <br />
        <span>CHANDRA JOSHI</span>
      </h1>

      <TypeAnimation
        sequence={[
          "Senior Manager",2000,
          "Business Planning Leader",2000,
          "Financial Analytics Expert",2000,
          "Power BI Developer",2000,
          "Automation Specialist",2000
        ]}
        speed={50}
        repeat={Infinity}
        className="typing"
      />

      <div className="company-badge">

        <FaBuilding />

        <span>Axis Max Life Insurance</span>

      </div>

      <p className="description">

        Helping insurance and financial organizations transform business data into strategic decisions through 
        Business Planning, Forecasting, Power BI, SQL, Python and Automation.

      </p>

    </>
  );

}

export default HeroTyping;