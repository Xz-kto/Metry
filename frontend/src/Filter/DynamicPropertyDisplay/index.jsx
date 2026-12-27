import { Heart, pic, rate } from "../../site";
import "./style.css";
export default function DynamicPropertyDisplay({ home }) {
  return (
    <div className="apartment-card-container-6">
      <img
        className="apartment-card-image-6"
        src={pic(home)}
        alt={home.title}
      />
      <div className="apartment-details-section-6">
        <div className="inner-wrapper-6">
          <Heart id={home.code} className="svg-container-6" />
        </div>
        <div className="apartment-info-container-6">
          <p className="apartment-description-style-6">{home.title}</p>
          <p className="apartment-rate-heading-6">{rate(home)}</p>
          <p className="property-description-style-6">{home.description}</p>
        </div>
      </div>
    </div>
  );
}
