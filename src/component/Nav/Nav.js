import React from 'react';
import {Navbar , Nav , Container} from 'react-bootstrap';
import './Nav.css';


const Navs = () =>{
  return(
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home" className='dor'> DORSIN </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#services">services</Nav.Link>
            <Nav.Link href="#features">features</Nav.Link>
            <Nav.Link href="#pricing">pricing</Nav.Link>
            <Nav.Link href="#team">team</Nav.Link>
            <Nav.Link href="#blog">blog</Nav.Link>
            <Nav.Link href="#content">content</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

  )
}

export default Navs;












