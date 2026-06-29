import React from 'react';
import { Carousel, Container, Row, Col, Image } from 'react-bootstrap';

function Home() {
  const roundImages = [
    'images/menu-01.jpg',
    'images/menu-02.jpg',
    'images/menu-03.jpg',
    'images/menu-04.jpg',
    'images/menu-05.jpg',
    'images/menu-06.jpg',
  ];

  return (
    <Container>
      <Carousel>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="images/slide1.jpg"
            alt="First slide"
          />
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="images/slide2.jpg"
            alt="Second slide"
          />
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="images/slide3.jpg"
            alt="Third slide"
          />
        </Carousel.Item>
      </Carousel>

      <Row className="mt-4 justify-content-center">
        {roundImages.map((src, index) => (
          <Col xs={4} md={2} key={index} className="text-center mb-3">
            <Image src={src} roundedCircle fluid style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
          </Col>
        ))}
      </Row>

      <h2 className="text-danger mt-3">This is Home Page</h2>
    </Container>
  );
}

export default Home;
