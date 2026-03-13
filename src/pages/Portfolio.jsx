
import ProjectCard from "../Components/ProjectCard";
import "./Card.css"

function Portfolio() {
    let projectCardData = [
        {
            paragraph: "Site de vende de produits frais en ligne",
            title: "Fresh Food",
            description: "Site réalisé avec PHP et MySQL ",
            image: "/fresh-food.jpg",
        },
        {
            paragraph: "Site de vende de produits frais en ligne",
            title: "Restaurant Akira",
            description: "Site réalisé avec WordPress",
            image: "/restaurant-japonais.jpg",
        },
        {
            paragraph: "Site de vende de produits frais en ligne",
            title: "Fresh Food",
            description: "Site réalisé avec LARAVL",
            image: "/espace-bien-etre.jpg",
        },
        {
            paragraph: "Site de vende de produits frais en ligne",
            title: "Fresh Food",
            description: "Utilisation des outils SEO ",
            image: "/seo.jpg",
        },
        {
            paragraph: "Site de vende de produits frais en ligne",
            title: "Fresh Food",
            description: "PHP -SYMFONY ",
            image: "/coder.jpg",
        },
        {
            paragraph: "Site de vende de produits frais en ligne",
            title: "Fresh Food",
            description: "Site réalisé avec FIGMA",
            image: "/screens.jpg",
        },
    ]
    return (
        <div>
        <img src='/banner.jpg' alt="#" className="w-100" style={{ height: "250px", objectFit: "cover" }} ></img>
            <div className="text-center mt-5 mb-5 ">
                <h1>Contact</h1>
                <p>Voici quelques-unes de mes réalisations.</p>
                <hr style={{ width: "400px", margin: "auto", borderTop: "4px solid #0632f7" }} />
            </div>
            <div className="container ">
                <div className="row ">
                    {projectCardData.map(element => (
                        <div className="col-md-4 ">
                            <ProjectCard
                                paragraph={element.paragraph}
                                title={element.title}
                                description={element.description}
                                image={element.image}
                            />
                        </div>
                    ))}
                    {/*   <div className="col-md-4">
                        <ProjectCard
                            paragraph:"Site de vende de produits frais en ligne"
                            title:"Fresh Food"
                            description:"Site réalisé avec PHP et MySQL "
                            image="/banner.jpg"
                        />
                    </div>
                    <div className="col-md-4">
                        <ProjectCard
                            paragraph:"Site de vende de produits frais en ligne"
                            title:"Restaurant Akira"
                            description:"Site réalisé avec WordPress"
                            image="/restaurant-japonais.jpg"
                        />
                    </div>
                    <div className="col-md-4">
                        <ProjectCard
                            paragraph:"Site de vende de produits frais en ligne"
                            title:"Espace bien-étre"
                            description:"Site réalisé avec LARAVEL"
                            image=""
                        />
                    </div>
                    <div className="col-md-4">
                        <ProjectCard
                            paragraph:"Site de vende de produits frais en ligne"
                            title:"SEO"
                            description:"Utilisation des outils SEO"
                            image=""
                        />
                    </div>
                    <div className="col-md-4">
                        <ProjectCard
                            paragraph:"Site de vende de produits frais en ligne"
                            title:"Création d'une API"
                            description:"PHP - SYMFONY"
                            image=""
                        />
                    </div>
                    <div className="col-md-4">
                        <ProjectCard
                            paragraph:"Site de vende de produits frais en ligne"
                            title:"Maquette d'n site web"
                            description:"Réalisé avec FIGMA"
                            image:""
                        />
                    </div>*/}
                </div>
            </div>
       
        </div>
    )
}
export default Portfolio;