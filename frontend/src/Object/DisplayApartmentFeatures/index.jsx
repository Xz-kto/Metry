import ApartmentFeatureDisplay from "../ApartmentFeatureDisplay";
import "./style.css";

function DisplayApartmentFeatures({ apartmentFeatureDataList }) {
  return (
    <div className="apartment-feature-container1-7">
      {apartmentFeatureDataList.map((data, index) => {
        return <ApartmentFeatureDisplay {...data} key={index} />;
      })}
    </div>
  );
}

export default DisplayApartmentFeatures;
