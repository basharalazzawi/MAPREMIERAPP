import { Container, Accordion } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaRegAddressBook } from "react-icons/fa";

function Mentions() {
    return (

        <div>
            <img src='/banner.jpg' alt="#" className="w-100" style={{ height: "250px", objectFit: "cover" }} ></img>


            <Container className="text-center mt-5 mb-5">
                <h1 >Mentions légales</h1>
                <hr style={{ width: "400px", margin: "auto", borderTop: "4px solid #0632f7" }} />

                <Accordion className="mt-5 text-start">
                    <Accordion.Item eventKey="0">
                        <Accordion.Header className="fs-blod">Editeur du site</Accordion.Header>
                        <Accordion.Body>
                            <p><FaRegAddressBook /> 40 rue Laure Diebold</p>
                            <p><FaMapMarkerAlt /> 69009 Lyon, France</p>
                            <p><FaPhone /> 10 20 30 40 50</p>
                            <p><FaEnvelope /> john.doe@gmail.com</p>
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="1">
                        <Accordion.Header>Hébergeur</Accordion.Header>
                        <Accordion.Body>
                            <strong>alwaysdata</strong> <br />
                            <address>91 Rue du Faubourg Saint-Honoré,75008 Paris  </address>
                        </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="2">
                        <Accordion.Header>Crédits</Accordion.Header>
                        <Accordion.Body>
                            <h5 className="fs-blod">Crédits</h5>
                            <p>
                                Ce site a été réalisé par John Doe, étudiant au{" "}
                                <Link href="#">Centre Européen de formation</Link>.
                            </p>
                            <p>
                                Les images utilisées sur ce site sont libres de droits et ont été
                                obtenues sur le site <Link href="#">Pixabay</Link>.
                            </p>
                            <p>
                                La favicon de ce site a été fournie par{" "}
                                <Link href="#">Freepik - Flaticon</Link>.
                            </p>
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
            </Container>
        </div>

    )
}

export default Mentions;