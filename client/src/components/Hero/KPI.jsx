import {
  FaBriefcase,
  FaBuilding,
  FaChartBar,
  FaRobot
} from "react-icons/fa";

function KPI({ number, text }) {

  let icon;

  if (text === "Years Experience")
    icon = <FaBriefcase />;

  else if (text === "Organizations")
    icon = <FaBuilding />;

  else if (text === "Dashboards")
    icon = <FaChartBar />;

  else
    icon = <FaRobot />;

  return (
    <div className="kpi-card">

      <div className="kpi-icon">
        {icon}
      </div>

      <h2>{number}+</h2>

      <p>{text}</p>

    </div>
  );
}

export default KPI;