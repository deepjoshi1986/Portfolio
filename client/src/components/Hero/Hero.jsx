import HeroTyping from "./HeroTyping";
import HeroButtons from "./HeroButtons";
import HeroImage from "./HeroImage";
import HeroStats from "./HeroStats";

import {
    Container,
    Row,
    Col
} from "react-bootstrap";



import "./Hero.css";

function Hero() {

    return (

        <section id="home" className="hero">

            <div className="overlay">

                <Container>

                    <Row className="align-items-center">

                        {/* LEFT SIDE */}

                        <Col lg={7}>

                            <HeroTyping />

                            <HeroButtons />

                            
                            <HeroStats />

                        </Col>

                        {/* RIGHT SIDE */}

                        <Col lg={5} className="text-center">

                            <HeroImage />

                        </Col>

                    </Row>

                </Container>

            </div>

        </section>

    );

}

export default Hero;