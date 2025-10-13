import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router';
import './Header.css';
function Header() {
    return(
        <>
         <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand as={Link} to='/signup' ><strong>Not Logged In</strong></Navbar.Brand>
          <Nav className="ml-auto">
            <Nav.Link as={Link} to="/login" className='nav-link'>Login</Nav.Link>
            <Nav.Link as={Link} to="/signup" className='nav-link'>SignUp</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
        </>
    )
}
export default Header;