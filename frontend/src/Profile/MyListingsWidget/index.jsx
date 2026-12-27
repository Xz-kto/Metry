import { useStateData, card } from "../../site";
import "./style.css";

function PropertyCard({ id, image, title, price, description }) {
  return (
    <div className="listing-card-9">
      <img src={image} className="property-card-img-9" alt={title} />
      <div className="property-card1-9">
        <a className="edit-button-text-style1-9" href={"#/Object?id=" + id}>
          Открыть
        </a>
        <p className="apartment-details-heading-9">{title}</p>
        <p className="highlighted-text-9">{price}</p>
        <p className="apartment-description-text-9">{description}</p>
      </div>
    </div>
  );
}

function MyListingsWidget() {
  const realEstateData = useStateData().ads.map(card);
  return (
    <div className="listings-container-9">
      <div className="central-content-container-9">
        <p className="main-title-heading-9">Мои объявления</p>
        <div className="property-listing-card-9">
          {realEstateData && realEstateData.length > 0 ? (
            realEstateData.map((property, index) => (
              <PropertyCard key={index} {...property} />
            ))
          ) : (
            <p className="no-listings-text-9">Объявления отсутствуют</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyListingsWidget;
