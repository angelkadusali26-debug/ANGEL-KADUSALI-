import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { userNavigate } from 'react-router'

const Menu = () => {
  let navigate = userNavigate()
  return (
    <Navbar collapseOnSelect expand="lg" bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand onClick={() => navigate('/')}>Recipe Finder App</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate('/recipe')}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate('/user')}>User</Nav.Link>
            <Nav.Link onClick={() => navigate('/recipe')}>Recipe</Nav.Link>
            <Nav.Link onClick={() => navigate('/ingredient')}>Ingredient</Nav.Link>
            <NavDropdown title="Category" id="collapsible-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Recipe Ingredient</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">

              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Rates</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Nav>
            <Nav.Link eventKey={2} href="#memes">
              Logout
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Menu