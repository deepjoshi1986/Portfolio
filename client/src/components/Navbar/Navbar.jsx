import { useState } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { BsMoonStarsFill, BsSunFill, BsLinkedin, BsGithub } from "react-icons/bs";
import "./Navbar.css";
import logo from "../../assets/logo/dj-logo.png";

function Navigation() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    document.body.classList.toggle("dark-theme");
    setDarkMode(!darkMode);
  };

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className="shadow-sm py-2 bg-white"
    >
      <Container>

        <Navbar.Brand href="#home" className="brand">

            <img
                src={logo}
                alt="DJ Logo"
                className="navbar-logo"
            />

            <div className="brand-text">

                <h5>Dinesh Joshi</h5>

                <small>Business Planning | Analytics</small>

            </div>

        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>

          <Nav className="ms-auto align-items-center">

            <Nav.Link href="#home">Home</Nav.Link>

            <Nav.Link href="#about">About</Nav.Link>

            <Nav.Link href="#experience">Experience</Nav.Link>

            <Nav.Link href="#skills">Skills</Nav.Link>

            <Nav.Link href="#projects">Projects</Nav.Link>

            <Nav.Link href="#contact">Contact</Nav.Link>

            <a
              href="https://www.linkedin.com/in/dinesh-joshi-206829171"
              target="_blank"
              rel="noreferrer"
              className="ms-3"
            >
              <BsLinkedin size={22} />
            </a>

            <a
              href="https://github.com/deepjoshi1986"
              target="_blank"
              rel="noreferrer"
              className="ms-3"
            >
              <BsGithub size={22} />
            </a>

            <Button
              variant="outline-primary"
              className="ms-3"
              onClick={toggleTheme}
            >
              {darkMode ? <BsSunFill /> : <BsMoonStarsFill />}
            </Button>

          </Nav>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default Navigation;
