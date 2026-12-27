import { useHome, Heart, rate, LocationMap } from "../../site";
import DisplayApartmentFeatures1 from "../DisplayApartmentFeatures1";
import DisplayApartmentFeatures from "../DisplayApartmentFeatures";

import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@mui/base";
import { object_info } from "../../mockData";
import "./style.css";

function ApartmentListingView() {
  const h = useHome();
  const images = h.photo
    ? [h.photo]
    : h.images.map((id) => "./stock/" + id + ".jpg");
  const items = h.features
    .split(", ")
    .map((apartmentFeatureText, i) => ({
      apartmentFeatureText,
      imgContent: object_info.apartmentFeatureDataList[i % 3].imgContent,
    }));
  const apartmentFeatureDataList1 = items.slice(0, 3),
    apartmentFeatureDataList = items.slice(3);

  const [currentIndex, setCurrentIndex] = useState(0);
  const thumbnailRefs = useRef([]);

  const scrollToThumbnail = (index) => {
    if (thumbnailRefs.current[index]) {
      thumbnailRefs.current[index].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  const goPrev = () => {
    const newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
    scrollToThumbnail(newIndex);
  };

  const goNext = () => {
    const newIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
    scrollToThumbnail(newIndex);
  };

  const handleThumbnailClick = (index) => {
    setCurrentIndex(index);
    scrollToThumbnail(index);
  };

  const [showPhone, setShowPhone] = useState(false);

  const handlePhoneClick = () => {
    setShowPhone(true);
  };

  return (
    <div>
      <div className="apartment-listing-card-7">
        <div className="property-card3-7" style={{ position: "relative" }}>
          <img
            src={images[currentIndex]}
            className="cover-image-container-7"
            alt="main"
          />

          {/* Prev/Next buttons */}
          <button onClick={goPrev} style={arrowStyle("left")}>
            ‹
          </button>
          <button onClick={goNext} style={arrowStyle("right")}>
            ›
          </button>

          {/* Scrollable thumbnail gallery */}
          <div className="image-gallery-scroll-container-7">
            <div className="image-gallery-row-7">
              {images.map((src, index) => (
                <img
                  key={index}
                  ref={(el) => (thumbnailRefs.current[index] = el)}
                  src={src}
                  className={`image-grid-item-7 ${index === currentIndex ? "active-thumb" : ""}`}
                  onClick={() => handleThumbnailClick(index)}
                  style={{
                    cursor: "pointer",
                    border: index === currentIndex ? "2px solid #000" : "none",
                  }}
                  alt={`thumbnail-${index}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Info section */}
        <div className="property-listing-card1-7">
          <div className="property-card2-7">
            <p className="apartment-details-text1-7">
              {h.title}
              <br />
              {h.city}
            </p>
            <div className="apartment-details-7">
              <Heart id={h.code} className="svg-container1-7" />
            </div>
          </div>
          <p className="rental-price-heading-text-style-7">{rate(h)}</p>
          <div className="user-info-container-7">
            <img
              src="./assets/image_f0d8eabc.png"
              className="profile-image-container-7"
              alt="user"
            />
            <div className="author-info-container-7">
              <p className="bold-header-text-style-7">Собственник</p>
              <p className="publication-info-7">Гостей до {h.guests}</p>
            </div>
          </div>

          <div className="center-aligned-column-container-7">
            <Link to={"/Bid?id=" + h.code}>
              <Button className="rental-button-7">Снять</Button>
            </Link>

            <Button
              className="phone-number-button-7"
              onClick={handlePhoneClick}
            >
              {showPhone ? "Номер не указан" : "Показать телефон"}
            </Button>
          </div>
        </div>
      </div>

      <LocationMap h={h} />
      <div className="apartment-details-container-7">
        <div className="description-container-7">
          <p className="heading-primary-7">Описание</p>
          <p className="description-text-styles-7">{h.description}</p>
        </div>
        {apartmentFeatureDataList1.length > 0 && (
          <div className="location-description-container-7">
            <p className="heading-primary-7">О квартире</p>
            <DisplayApartmentFeatures1
              apartmentFeatureDataList1={apartmentFeatureDataList1}
            />
          </div>
        )}

        {apartmentFeatureDataList.length > 0 && (
          <div className="location-description-container-7">
            <p className="heading-primary-7">О доме</p>
            <DisplayApartmentFeatures
              apartmentFeatureDataList={apartmentFeatureDataList}
            />
          </div>
        )}
        <div className="location-description-container-7">
          <p className="heading-primary-7">Расположение</p>
          <p className="description-text-styles-7">{h.description}</p>
        </div>
      </div>
    </div>
  );
}

const arrowStyle = (side) => ({
  position: "absolute",
  top: "40%",
  [side]: "10px",
  transform: "translateY(-50%)",
  fontSize: "2rem",
  background: "rgba(0,0,0,0.4)",
  color: "#fff",
  border: "none",
  borderRadius: "50%",
  width: "50px",
  height: "50px",
  cursor: "pointer",
  zIndex: 10,
});

export default ApartmentListingView;
