import { FaCode, FaPaintBrush, FaSearch } from "react-icons/fa"
function Services() {
    return (
        <div>
            <img src='/banner.jpg' alt="#" className="w-100" style={{ height: "250px", objectFit: "cover" }} ></img>
            <div className="container text-center py-5">
                <h1 className="mb-3">Mon offre de services</h1>
                <p>Voici les prestations sur lesquelles je peux intervenir</p>
                <div className="row mt-5">
                    <div className="col-md-4">
                        <div className="card p-4 shadow-sm">
                            <FaPaintBrush size={40} className="text-primary mx-auto mb-3" />
                            <h2>UX Design</h2>
                            <p>
                                L'UX Design est une discipline qui consiste à
                                concevoir desproduits sites web ,pplications mobiles, logiciels, objets connectés , etc .
                                enplacant l'utilisateur au centre des préoccupation.
                                L'objectif est de rendre .
                            </p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card p-4 shadow-sm ">
                            <FaCode size={40} className="text-primary mx-auto mb-3" />
                            <h2>Développement web</h2>
                            <p>
                                Le développement de sites web consiste à créer des
                                sites internet en utilisant des langages de programmation
                                HTML, CSS JAVASCRIPT, PHP , java , c++ , ptthon , Ruby etc.
                                et des frameworks Bootstrap,React Angular.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card p-4 shadow-sm">
                            <FaSearch size={40} className="text-primary mx-auto mb-3" />
                            <h2>Référencement</h2>
                            <p>
                                Le référencement naturel SEO est une technique qui consiste à ptimiser
                                un site web pour le faire remonter dans les eésultats
                                des moteur de recherche Google,Bing,Yahoo,etc.
                                L'objectif est d'attirer un aximum de visieurs qualifiés sue le sits.


                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Services;