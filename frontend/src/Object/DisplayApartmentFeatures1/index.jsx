import ApartmentFeatureDisplay from "../ApartmentFeatureDisplay";
import "./style.css";

function DisplayApartmentFeatures1({ apartmentFeatureDataList1 }) {
  return (
    <div className="apartment-feature-container1-7">
      {apartmentFeatureDataList1.map((data, index) => {
        return <ApartmentFeatureDisplay {...data} key={index} />;
      })}
    </div>
  );
}

export default DisplayApartmentFeatures1;
