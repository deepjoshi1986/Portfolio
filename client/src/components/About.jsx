import { Container, Row, Col, Button } from "react-bootstrap";
import { FaDownload, FaBriefcase, FaChartLine, FaRobot } from "react-icons/fa";
import about from "../assets/images/about.png";
import resume from "../assets/resume/resume.pdf";
import "./About.css";

function About() {
  return (
    <section id="about" className="about-section">

      <Container>

        <Row className="align-items-center">

          <Col lg={5} className="text-center">

            <img
              src={about}
              alt="Dinesh Joshi"
              className="about-image"
            />

          </Col>

          <Col lg={7}>

            <h6 className="section-subtitle">
              ABOUT ME
            </h6>

            <h2 className="section-title">
              Business Planning Leader &
              <br />
              Financial Analytics Professional
            </h2>

            <p className="about-text">

              I am a Senior Manager with 14+ years of experience in
              Business Planning, Forecasting, Financial Analytics,
              Automation and Enterprise Data Solutions within the
              Insurance industry.

            </p>

            <p className="about-text">

              I specialize in transforming complex business data into
              actionable insights using Power BI, SQL, Python,
              ETL and intelligent automation to support strategic
              business decisions.

            </p>

            <div className="about-highlights">

              <div className="highlight">

                <FaBriefcase />

                <span>14+ Years Experience</span>

              </div>

              <div className="highlight">

                <FaChartLine />

                <span>Business Planning & Forecasting</span>

              </div>

              <div className="highlight">

                <FaRobot />

                <span>Automation & Analytics</span>

              </div>

            </div>

            <div className="conference-box">

              🌍 Represented Bajaj Allianz Life Insurance at the
              <strong> Partner Success Forum – Dubai 2022</strong>

            </div>

            <Button
              href={resume}
              download
              size="lg"
              className="resume-btn"
            >

              <FaDownload />

              {" "}Download Resume

            </Button>

          </Col>

        </Row>

      </Container>

    </section>
  );
}

export default About;