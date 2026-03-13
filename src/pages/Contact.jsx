import { Container, Col, Form, Button } from "react-bootstrap";
function Contact() {
    return (
        <Container >
            <div className="text-center mt-5 mb-5 ">
                <h1>Contact</h1>
                <p>Pour me contacter en vue d'un entretien ou d'une future collaboration, merci de remplir le formulaire de contact.</p>
                <hr style={{ width: "900px", margin: "auto", borderTop: "4px solid #0632f7" }} />
            </div>
            <section className="container my-5">

                <div className="row shadow p-4 bg-light rounded">
                    <Col className="md-4">
                        <h3>Formulaire de contact</h3>
                        <Form>
                            <Form.Group className="mb-3">
                                <Form.Control type="text" placeholder="Votre nom" />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Control type="email" placeholder="Votre adresse email" />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Control type="tel" placeholder="Votre numéro de téléphone" />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Control type="text" placeholder="Sujet" />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Control as="textarea" rows={13} placeholder="Votre message" />
                            </Form.Group>
                            <Button variant="primary ">Envoyer</Button>
                        </Form>
                    </Col>

                    <Col className="md-4" >
                        <h3>Mes coordonnées</h3>
                        <p>John Doe<br />
                            40 rue Laure Diebold<br />
                            69009 Lyon, France<br />
                            10 20 30 40 50<br />
                            john.doe@gmail.com</p>

                        <img title="Google Map"
                            src="/GoogleMapTA.webp"
                            width="500px" height="400" alt="#" > 
                        </img>
                    </Col>
                </div>


            </section>


        </Container>

    )
}

export default Contact;