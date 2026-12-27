import "./style.css";

function NewListingSection({ period, choose }) {
  return (
    <div>
      <p className="announcement-title-text-style-2">Новое объявление</p>
      <div className="announcement-options-container-2">
        <div
          className="rental-card-2"
          onClick={() => choose("month")}
          style={{ outline: period === "month" ? "2px solid #ffd050" : "" }}
        >
          <div className="daily-rental-card-2">
            <img
              src="./assets/image_a8c14b9d.png"
              className="image-with-text-container-2"
            />
            <p className="daily-rental-heading-2">Сдать длительно</p>
          </div>
        </div>
        <div
          className="rental-card-2"
          onClick={() => choose("day")}
          style={{ outline: period === "day" ? "2px solid #ffd050" : "" }}
        >
          <div className="daily-rental-card-2">
            <img
              src="./assets/image_5b71beb9.png"
              className="image-with-text-container-2"
            />
            <p className="daily-rental-heading-2">Сдать посуточно</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewListingSection;
