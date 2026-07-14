import { Button } from "react-bootstrap";

import {
  FaDownload,
  FaFolderOpen,
  FaEnvelope
} from "react-icons/fa";

import resume from "../../assets/resume/resume.pdf";

function HeroButtons() {

    return (

        <div className="hero-buttons">

            <Button
                href={resume}
                download
                size="lg"
                className="btn-primary-custom"
            >
                <FaDownload />
                &nbsp;
                Download Resume
            </Button>

            
            <Button
                href="#contact"
                size="lg"
                className="btn-light-custom"
            >
                <FaEnvelope />
                &nbsp;
                Contact Me
            </Button>

        </div>

    );

}

export default HeroButtons;