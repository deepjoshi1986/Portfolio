import KPI from "./KPI";

function HeroStats() {

    return (

        <div className="kpi-grid">

            <KPI
                number={14}
                text="Years Experience"
            />

            <KPI
                number={5}
                text="Companies"
            />

            <KPI
                number={100}
                text="Dashboards"
            />

            <KPI
                number={25}
                text="Automation"
            />

        </div>

    );

}

export default HeroStats;