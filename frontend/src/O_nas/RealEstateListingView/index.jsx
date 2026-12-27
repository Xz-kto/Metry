import RealEstateInfoBlock1 from "../RealEstateInfoBlock1";
import "./style.css";

function RealEstateListingView() {
  return (
    <div className="metro-style-1">
      <div className="content-container-1">
        <div className="vertical-centered-text-block-1">
          <p className="large-heading-with-date-1">Метры</p>
          <p className="meta-info-text-style-1">Работаем с 25 Марта 2025</p>
        </div>
      </div>
      <RealEstateInfoBlock1 />
    </div>
  );
}

export default RealEstateListingView;
