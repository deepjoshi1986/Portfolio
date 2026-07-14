import profile from "../../assets/images/profile.png";

import {
  FaBriefcase,
  FaCheckCircle,
  FaAward
} from "react-icons/fa";

function HeroImage() {

  return (

    <div className="hero-image-wrapper">

      <div className="hero-image-card">
        <div className="availability">
        <span className="status-dot"></span>
         Available for Leadership Roles

        </div>
        <img
          src={profile}
          alt="Dinesh Chandra Joshi"
          className="profile-image"
        />

        <div className="image-overlay">

          <div className="badge company">

            <FaBriefcase />

            <span>  Senior Manager</span>

          </div>

          <div className="badge experience">

            <FaAward />

            <span>14+ Years Experience</span>

          </div>

          

        </div>

      </div>

    </div>

  );

}

export default HeroImage;