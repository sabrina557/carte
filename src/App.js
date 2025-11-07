// React and third-party styling/components
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap base styles
import { Container, Navbar, Nav, Card, Button, Form, Row, Col } from "react-bootstrap"; // Bootstrap React components
import "./App.css"; // App-specific styles

function App() {
  return (
    <>
      {/* ===== Navbar =====
          Top navigation bar for site branding and links.
          Uses react-bootstrap's Navbar for responsive behavior. */}
      <Navbar bg="light" expand="lg" className="shadow-sm">
        <Container>
          {/* Brand / logo area */}
          <Navbar.Brand href="#home" className="fw-bold text-primary">
            TopPC
          </Navbar.Brand>
          {/* Toggle shown on small screens */}
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            {/* Right-aligned navigation links */}
            <Nav className="ms-auto">
              <Nav.Link href="#home">Accueil</Nav.Link>
              <Nav.Link href="#Contact">Contact</Nav.Link>
              <Nav.Link href="#Aide">Aide</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ===== Main content =====
          Contains the hero/title, the product cards grid, and the contact form. */}
      <Container className="App py-5">
        {/* Page heading / hero message */}
        <h1 className="text-center fw-bold mb-5 text-dark">
          Des PC portables pour apprendre, créer et réussir !
        </h1>

        {/* ===== Product cards grid =====
            Responsive grid: 1 column on xs, 2 on sm, 3 on md+.
            Each product is represented by a Card with image, title, description and action button. */}
        <Row xs={1} sm={2} md={3} className="g-4">
          {/* Product card 1: Lenovo */}
          <Col>
            <Card className="product-card">
              {/* Product image */}
              <Card.Img
                variant="top"
                src="https://mk-media.mytek.tn/media/catalog/product/cache/8be3f98b14227a82112b46963246dfe1/p/c/pc-portable-lenovo-ideapad-1-15ijl7-intel-celeron-n4500-8go-256go-ssd-gris-mt.jpg"
                alt="PC Portable LENOVO"
              />
              <Card.Body>
                {/* Product title and short spec */}
                <Card.Title>LENOVO 8Go 256Go SSD - Gris</Card.Title>
                <Card.Text>
                  Écran 15.6" HD • Intel Celeron N4500 • 8 Go RAM • 256 Go SSD.
                </Card.Text>
                {/* Call-to-action: add to cart (no cart logic implemented) */}
                <Button variant="secondary" className="w-100">Ajouter au panier</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Product card 2: HP */}
          <Col>
            <Card className="product-card">
              <Card.Img
                variant="top"
                src="https://mk-media.mytek.tn/media/catalog/product/cache/8be3f98b14227a82112b46963246dfe1/p/c/pc-portable-hp-15-fd0298nk-intel-n100-16go-256go-ssd-noir-mt.jpg"
                alt="PC Portable HP"
              />
              <Card.Body>
                <Card.Title>HP 16Go 256Go SSD - Noir</Card.Title>
                <Card.Text>
                  Écran 15.6" HD • Intel N100 • 16 Go RAM • 256 Go SSD.
                </Card.Text>
                <Button variant="secondary" className="w-100">Ajouter au panier</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Product card 3: Dell */}
          <Col>
            <Card className="product-card">
              <Card.Img
                variant="top"
                src="https://mk-media.mytek.tn/media/catalog/product/cache/8be3f98b14227a82112b46963246dfe1/p/c/pc-portable-dell-vostro-3530-i3-13eme-gen-32go-512g-ssd-noir.jpg"
                alt="PC Portable DELL"
              />
              <Card.Body>
                <Card.Title>DELL Vostro 32Go 512Go SSD - Noir</Card.Title>
                <Card.Text>
                  Écran 15.6" Full HD • Intel i3-1305U • 32 Go RAM • 512 Go SSD.
                </Card.Text>
                <Button variant="secondary" className="w-100">Ajouter au panier</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* ===== Contact form =====
            Basic contact form with name, email and message fields.
            Currently a static form (no submit handler). Consider wiring to state/API later. */}
        <section id="Contact" className="mt-5">
          <h2 className="text-center mb-4 fw-bold text-dark">Contactez-nous</h2>
          <p className="text-center text-muted mb-4">
            Nous vous répondrons dès que possible.
          </p>

          <Form className="contact-form mx-auto">
            {/* Name input */}
            <Form.Group className="mb-3" controlId="formName">
              <Form.Label>Nom</Form.Label>
              <Form.Control type="text" placeholder="Entrez votre nom" />
            </Form.Group>

            {/* Email input */}
            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Entrez votre adresse email" />
            </Form.Group>

            {/* Message textarea */}
            <Form.Group className="mb-3" controlId="formMessage">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Votre message..." />
            </Form.Group>

            {/* Submit button (no submission logic yet) */}
            <div className="text-center">
              <Button variant="secondary" type="submit" className="px-5" >
                Envoyer
              </Button>
            </div>
          </Form>
        </section>
      </Container>

      {/* ===== Footer =====
          Simple centered footer with copyright. */}
      <footer className="footer text-center py-4 mt-5">
        <p className="mb-0 text-muted">© 2025 TopPC — Tous droits réservés.</p>
      </footer>
    </>
  );
}

export default App;
