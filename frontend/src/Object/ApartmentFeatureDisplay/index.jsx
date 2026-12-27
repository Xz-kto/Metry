import "./style.css";

function ApartmentFeatureDisplay({ imgContent, apartmentFeatureText }) {
  return (
    <div className="apartment-feature-container-7">
      <img alt="" className="apartment-feature-image-7" src={imgContent} />
      <p className="apartment-feature-text-style-7">{apartmentFeatureText}</p>
    </div>
  );
}

export default ApartmentFeatureDisplay;
