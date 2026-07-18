import Button from "./Button";

function Card({ title, description, image, tech, link }) {
    return (
    <div className="card">

      <div className="image-container">
        <img
          src={image}
          alt={title}
          className="card-image"
        />
      </div>

      <div className="card-content">

        <h3>{title}</h3>

        <p>{description}</p>

        <div className="tech-stack">
          {tech.map((item, index) => (
            <span key={index}>{item}</span>
          ))}
        </div>

        <Button text="View Project" 
            link={link}
/>

      </div>

    </div>
  );
}

export default Card;