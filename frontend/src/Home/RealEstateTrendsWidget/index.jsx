import { Link } from "react-router-dom";
import "./style.css";

function RealEstateTrendsWidget() {
  return (
    <div className="popular-searches-container">
      <p className="highlighted-heading">Часто ищут</p>
      <div className="featured-items-container">
        <Link to="/Filter?price=30000">
          <div className="card-container">
            <img
              src="./assets/image_2007ddfe.png"
              className="room-thumbnail-image"
            />
            <p className="room-description-text-style">До 30 000 ₽</p>
          </div>
        </Link>
        <Link to="/Filter?rooms=3">
          <div className="card-container">
            <img
              src="./assets/image_cb29d078.png"
              className="room-thumbnail-image"
            />
            <p className="room-description-text-style">3 - комнатные</p>
          </div>
        </Link>
        <Link to="/Filter?period=day">
          <div className="card-container">
            <img
              src="./assets/image_3aba8e3e.png"
              className="room-thumbnail-image"
            />
            <p className="rental-heading">
              Снять квартиру <br />
              посуточно
            </p>
          </div>
        </Link>
        <Link to="/Filter?type=Комната">
          <div className="card-container">
            <img
              src="./assets/image_d19520d7.png"
              className="room-thumbnail-image"
            />
            <p className="room-description-text-style">Снять комнату</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default RealEstateTrendsWidget;
