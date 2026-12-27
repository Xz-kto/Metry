import { City, all, rate, pic, Heart } from "../../site";
import { Link } from "react-router-dom";
import "./style.css";
import { guestData as original } from "../../mockData";

function GuestSelectionSection() {
  const city = City();
  const guestData = all()
    .filter((h) => city === "Все города" || h.city === city)
    .slice(0, 4)
    .map((h, i) =>
      city === "Екатеринбург"
        ? { ...original[i], id: "G" + i }
        : {
            id: h.code,
            image: pic(h),
            info: [h.title, h.city + ", " + h.district],
            price: rate(h),
          },
    );
  if (!guestData || guestData.length === 0) {
    return null;
  }

  return (
    <div className="guest-selection-container">
      <p className="guest-selection-title">Выбор гостей</p>
      <div className="guest-selection-container1">
        {guestData.map((item, index) => (
          <Link to={"/Object?id=" + item.id} key={index}>
            <div className="rental-card">
              <div
                className="flex-column-container2"
                style={{
                  backgroundImage: `url(${item.image})`,
                  backgroundPosition: "50%",
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                }}
              >
                <Heart id={item.id} className="svg-container1" />
              </div>
              <div className="rental-info-container">
                <p className="rental-price-heading">{item.price}</p>
                <div className="fullwidth-container">
                  {item.info.map((line, idx) => (
                    <p className="property-listing-card" key={idx}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default GuestSelectionSection;
