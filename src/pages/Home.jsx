import { Container, Button, Modal } from "react-bootstrap";
import { useState } from "react";


function Home() {
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true)
    return (
        <div >
            <div className="position-relative">
                <img src="/hero-bg.jpg " alt="jpg" className="w-100" style={{ height: "550px", objectFit: "cover" }} />
                <Container className="position-absolute top-50 start-50 translate-middle text-center text-white">
                    <h1 className="fw-bold ">Bonjour, je suis John Doe</h1>
                    <h2 className="fw-bold">Développeur web full stack</h2>
                    <div >
                        <Button variant="danger" className="mt-3" onClick={handleShow}>
                            En Savoir Plus
                        </Button>

                        <Modal
                            show={show}
                            onHide={handleClose}
                            backdrop="static"
                            keyboard={false}
                        >
                            <Modal.Header closeButton>
                                <Modal.Title > Mon profil GitH</Modal.Title>
                            </Modal.Header>
                            <Modal.Body  >
                                <div className="row" >
                                    <div className="col-5">
                                        <div class="col-md-5 text-center">
                                            <img src="/js.png"  className="img-fluid " alt="#" />
                                        </div>
                                    </div>
                                    <div className="col-7">
                                        <div className="info-line">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">
                                                <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
                                            </svg>
                                            <a href="https://api.github.com/users/github-john-doe" class="text-info text-decoration-none ms-2">John Doe</a>
                                        </div>
                                        <hr />
                                        <div className="info-line">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-fill" viewBox="0 0 16 16">
                                                <path fill-rule="evenodd" d="M4 4a4 4 0 1 1 4.5 3.969V13.5a.5.5 0 0 1-1 0V7.97A4 4 0 0 1 4 3.999zm2.493 8.574a.5.5 0 0 1-.411.575c-.712.118-1.28.295-1.655.493a1.3 1.3 0 0 0-.37.265.3.3 0 0 0-.057.09V14l.002.008.016.033a.6.6 0 0 0 .145.15c.165.13.435.27.813.395.751.25 1.82.414 3.024.414s2.273-.163 3.024-.414c.378-.126.648-.265.813-.395a.6.6 0 0 0 .146-.15l.015-.033L12 14v-.004a.3.3 0 0 0-.057-.09 1.3 1.3 0 0 0-.37-.264c-.376-.198-.943-.375-1.655-.493a.5.5 0 1 1 .164-.986c.77.127 1.452.328 1.957.594C12.5 13 13 13.4 13 14c0 .426-.26.752-.544.977-.29.228-.68.413-1.116.558-.878.293-2.059.465-3.34.465s-2.462-.172-3.34-.465c-.436-.145-.826-.33-1.116-.558C3.26 14.752 3 14.426 3 14c0-.599.5-1 .961-1.243.505-.266 1.187-.467 1.957-.594a.5.5 0 0 1 .575.411" />
                                            </svg>
                                        </div>
                                        <hr />
                                        <div className="info-line">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-card-heading" viewBox="0 0 16 16">
                                                <path d="M14.5 3a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2z" />
                                                <path d="M3 8.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5m0-5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5z" />
                                            </svg>
                                            <span className="ms-2">
                                                As we all know, John Doe's identity is unknown.
                                                I just wanted to contribute without being known.
                                            </span>
                                        </div>
                                        <hr />
                                        <div className="info-line">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-box" viewBox="0 0 16 16">
                                                <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5 8 5.961 14.154 3.5zM15 4.239l-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923zM7.443.184a1.5 1.5 0 0 1 1.114 0l7.129 2.852A.5.5 0 0 1 16 3.5v8.662a1 1 0 0 1-.629.928l-7.185 2.874a.5.5 0 0 1-.372 0L.63 13.09a1 1 0 0 1-.63-.928V3.5a.5.5 0 0 1 .314-.464z" />
                                            </svg>
                                            <span className="ms-2">Repositories : 1</span>
                                        </div>
                                        <hr />
                                        <div className="info-line">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">
                                                <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
                                            </svg>
                                            <span className="ms-2">Followers : 16</span>
                                        </div>
                                        <hr />
                                        <div className="info-line">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">
                                                <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
                                            </svg>
                                            <span className="ms-2">Following : 0</span>
                                        </div>
                                    </div>
                                </div>

                            </Modal.Body>
                            <Modal.Footer>
                                <Button variant="secondary" onClick={handleClose}>
                                    Fermer
                                </Button>
                            </Modal.Footer>
                        </Modal>


                    </div>

                </Container>
            </div>
            <Container>
                <section className="container my-5">
                    <div className="row shadow p-4 bg-light rounded">
                        {/* A propos*/}
                        <div className="col-md-6">
                            <h3>A propos</h3>
                            <img src="/john-doe-about.jpg" className="img-fluid mb-3" alt="jpg" />

                            <p> Lorem ipsum dolor sit amet consectetur adipisicing elit.
                                Optio necessitatibus consectetur tempore.</p>

                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                                Optio necessitatibus consectetur tempore. </p>

                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                                Optio necessitatibus consectetur tempore</p>
                        </div>
                        {/* Skills */}
                        <div className="col-md-6">
                            <h3>Mes compétences</h3>
                            <p>HTML5 90%</p>
                            <div className="progress mb-3">
                                <div className="progress-bar bg-danger" style={{ width: "90%" }}></div>
                            </div>
                            <p>CSS3 80%</p>
                            <div className="progress mb-3">
                                <div className="progress-bar bg-info" style={{ width: "80%" }}></div>
                            </div>
                            <p>JAVASCRIPT 70%</p>
                            <div className="progress mb-3">
                                <div className="progress-bar bg-warning" style={{ width: "70%" }}></div>
                            </div>
                            <p>PHP 60%</p>
                            <div className="progress mb-3">
                                <div className="progress-bar bg-success" style={{ width: "60%" }}></div>
                            </div>
                            <p>REACT 50%</p>
                            <div className="progress mb-3">
                                <div className="progress-bar bg-primary" style={{ width: "50%" }}></div>
                            </div>
                        </div>
                    </div>
                </section>
            </Container>
        </div>
    )
}

export default Home;