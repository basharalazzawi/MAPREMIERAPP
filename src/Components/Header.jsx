
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './Navbar.css';

function Header() {
  return (
    <Navbar expand="sm" bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav className=" mr-auto" >
            <Nav.Link className="link-underline" href="/">Home</Nav.Link>
            <Nav.Link className="link-underline" href="/Services">Servicer</Nav.Link>
            <Nav.Link className="link-underline" href="/Portfolio">Portfolio</Nav.Link>
            <Nav.Link className="link-underline" href="/Contact">Contact</Nav.Link>
            <Nav.Link className="link-underline" href="/Mentions">Mentions légales</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header; 
