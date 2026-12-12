import "./style.css";

export default function Item({
  title = "Card title",
  description = "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.",
  buttonText = "Find Out More!",
  imageSrc = "/images/placeholder-500x325.svg",
  imageAlt = "500 x 325",
}) {
  return (
    <div className="col-lg-3 col-md-6 mb-4">
      <div className="card h-100">
        <img className="card-img-top" src={imageSrc} alt={imageAlt} />
        <div className="card-body">
          <h4 className="card-title">{title}</h4>
          <p className="card-text">{description}</p>
        </div>
        <div className="card-footer hero-card-footer py-3">
          <a href="#!" className="btn btn-primary">
            {buttonText}
          </a>
        </div>
      </div>
    </div>
  );
}
