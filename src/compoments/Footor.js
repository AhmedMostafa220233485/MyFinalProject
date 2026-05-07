import { Container, Row, Col } from "react-bootstrap";
import logo from "../assets/image3.png";
import navIcon1 from "../assets/photo23.webp";
import navIcon2 from "../assets/image00.png";
import navIcon3 from "../assets/imagq.jpg";
export const Footor = () => {
 return (
 <footer className="footer">
 <Container>
 <Row className="align-items-center">

 <Col size={12} sm={6}>
 <img src={logo} alt="Logo" />
 </Col>
 <Col size={12} sm={6} className="text-center text-sm-end">
 <div className="social-icon">
 <a href="https://www.facebook.com/?locale=ar_AR"><img src={navIcon1} alt="facebook" /></a>
 <a href="https://www.instagram.com/?hl=ar"><img src={navIcon2} alt="instagram" /></a>
 <a href="https://www.linkedin.com/login/ar"><img src={navIcon3} alt="linkedin" /></a>
 </div>
 <p>Copyright 2026. All Rights Reserved</p>
 </Col>
 </Row>
 </Container>
 </footer>
 )
}