import { Container, Row, Col } from "react-bootstrap";
import { ArrowRightCircle } from "react-bootstrap-icons";
import myphoto from "../assets/myphoto.jpg";
import { useState } from 'react';
import MyCV from '../assets/CV.pdf';

export const Banner = () => {
  // 1. الجزء الخاص بالمتغيرات (Logic)
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');
  const [delta, setDelta] = useState(300 - Math.random() * 100);
  const [index, setIndex] = useState(1);
  const toRotate = [ "Web Developer", "Web Designer", "UI/UX Designer" ];
  const period = 2000;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = MyCV;
    link.download = 'My_CV.pdf';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 2. الجزء الخاص بالعرض (Return JSX)
  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6} xl={7}>
            <span className="tagline">Welcome to my Portfolio</span>
            <h1>
              {"Hi! I'm Ahmed Mostafa"} <span className="wrap">Web Developer</span>
            </h1>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Amet fugit iste nobis tempora obcaecati possimus distinctio.
            </p>
            <button onClick={handleDownload}>
              Download CV <ArrowRightCircle size={25} />
            </button>
          </Col>
          <Col xs={12} md={6} xl={5}>
            <img src={myphoto} alt="myphoto" />
          </Col>
        </Row>
      </Container>
    </section>
  );
};