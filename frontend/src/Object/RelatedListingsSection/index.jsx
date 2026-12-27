import { all, card, useHome, Heart } from "../../site";

import { Link } from "react-router-dom";
import "./style.css";

function RelatedListingsSection() {
  const h = useHome(),
    relatedListings = all()
      .filter((x) => x.city === h.city && x.code !== h.code)
      .slice(0, 3)
      .map(card);
  if (!relatedListings || relatedListings.length === 0) {
    return null;
  }

  return (
    <div className="listings-container1-7">
      <p className="prominent-heading-7">Похожие Объявления</p>
      <div className="listings-container-7">
        {relatedListings.map((listing) => (
          <Link to={"/Object?id=" + listing.id} key={listing.id}>
            <div className="property-listing-card-7">
              <div
                className="flex-column-container-7"
                style={{
                  backgroundImage: `url(${listing.image})`,
                }}
              >
                <Heart id={listing.id} className="svg-container2-7" />
              </div>
              <div className="property-card-7">
                <p className="purple-heading-7">{listing.title}</p>
                <p className="standout-price-text-7">{listing.price}</p>
                <p className="apartment-details-text-7">
                  {listing.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default RelatedListingsSection;
