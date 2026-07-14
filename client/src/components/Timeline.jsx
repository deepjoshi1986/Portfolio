import { Container } from "react-bootstrap";
import "./Timeline.css";

const timeline = [

  {
    year: "2024 - Present",
    company: "Axis Max Life Insurance",
    role: "Senior Manager",
    tech: "Business Planning • Forecasting • Power BI • SQL • Python"
  },

  {
    year: "2021 - 2024",
    company: "Bajaj Allianz Life Insurance",
    role: "Manager",
    tech: "Financial Analytics • Automation • Power BI"
  },

  {
    year: "2017 - 2021",
    company: "PNB MetLife",
    role: "Deputy Manager",
    tech: "MIS • SQL • Forecasting • Reporting"
  },

  {
    year: "2014 - 2017",
    company: "Aviva Life Insurance",
    role: "Senior Executive",
    tech: "Business Analysis • Reporting"
  },

  {
    year: "2012 - 2014",
    company: "IBM Daksh",
    role: "Executive",
    tech: "Operations • Customer Service"
  }

];

function Timeline() {

  return (

    <section id="experience" className="timeline-section">

      <Container>

        <h6 className="section-subtitle">
          EXPERIENCE
        </h6>

        <h2 className="section-title">
          Career Journey
        </h2>

        <div className="timeline">

          {timeline.map((item, index) => (

            <div
              key={index}
              className="timeline-item"
            >

              <div className="timeline-dot"></div>

              <div className="timeline-content">

                <span className="year">
                  {item.year}
                </span>

                <h3>{item.company}</h3>

                <h5>{item.role}</h5>

                <p>{item.tech}</p>

              </div>

            </div>

          ))}

        </div>

      </Container>

    </section>

  );

}

export default Timeline;