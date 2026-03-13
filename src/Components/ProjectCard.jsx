
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function ProjectCard({ title, description, image, paragraph }) {
    return (
        <div>

            <Card className=" mb-4" style={{ width: '25rem', objectFit: "cover" }}>
                <Card.Img variant="top" src={image} alt="#" />
                <Card.Body className='shadow'>
                    <div className='text-center'>
                        <strong >{title} </strong>
                        <Card.Text >{paragraph}</Card.Text>
                        <Button variant="primary" >Voir le site </Button>
                    </div>
                </Card.Body>
                <Card.Footer className='text-center'>{description}</Card.Footer>
            </Card>

        </div>

    )
}
export default ProjectCard;