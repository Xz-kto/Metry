import { find, card, Heart, useStateData } from "../../site";

import { Link } from "react-router-dom";
import "./style.css";

function FeaturedCard({ id, image, title, price, description }) {
  return (
    <div className="listing-card-9">
      <img src={image} className="property-card-img-9" alt={title} />
      <div className="property-card1-9">
        <Heart id={id} className="svg-container-favorites-9" />
        <p className="apartment-details-heading-9">{title}</p>
        <p className="highlighted-text-9">{price}</p>
        <p className="apartment-description-text-9">{description}</p>
      </div>
    </div>
  );
}

function FavoriteSelectionView() {
  const { saved } = useStateData(),
    realEstateData1 = saved
      .map((id) => find(id))
      .filter(Boolean)
      .map(card);
  return (
    <div className="favorite-listing-container-favorites-9">
      <div className="featured-listing-container-favorites-9">
        <p className="favorite-heading-favorites-9">Избранное</p>
        <div className="property-listing-card-9">
          {realEstateData1 && realEstateData1.length > 0 ? (
            realEstateData1.map((property, index) => (
              <Link key={index} to={"/Object?id=" + property.id}>
                <FeaturedCard {...property} />
              </Link>
            ))
          ) : (
            <p className="no-favorites-text-9">Нет избранных объявлений</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default FavoriteSelectionView;
