import "./style.css";

function RealEstateSection({ onSelectType, kind }) {
  return (
    <div className="real-estate-type-selector-2">
      <p className="announcement-title-text-style-2">Тип недвижимости</p>
      <div className="property-type-selector-2">
        <div
          onClick={() => onSelectType("apartment")}
          style={{ outline: kind === "apartment" ? "2px solid #ffd050" : "" }}
        >
          <div className="apartment-card-2">
            <img
              src="./assets/image_cb29d078.png"
              className="apartment-thumbnail-2"
              alt="Квартира"
            />
            <p className="apartment-title-text-style-2">Квартира</p>
          </div>
        </div>

        <div
          onClick={() => onSelectType("room")}
          style={{ outline: kind === "room" ? "2px solid #ffd050" : "" }}
        >
          <div className="apartment-card-2">
            <img
              src="./assets/image_d19520d7.png"
              className="apartment-thumbnail-2"
              alt="Комната"
            />
            <p className="apartment-title-text-style-2">Комната</p>
          </div>
        </div>

        <div
          onClick={() => onSelectType("house")}
          style={{ outline: kind === "house" ? "2px solid #ffd050" : "" }}
        >
          <div className="apartment-card-2">
            <img
              src="./assets/image_7ec52c18.png"
              className="apartment-thumbnail-2"
              alt="Дом"
            />
            <p className="apartment-title-text-style-2">Дом</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RealEstateSection;
