import { City } from "../../site";
import { Link } from "react-router-dom";
import { Button } from "@mui/base";
import DynamicPropertyRenderer from "../DynamicPropertyRenderer";
import "./style.css";

function RentalPropertySection() {
  return (
    <div className="rental-card-container-6">
      <div className="rental-property-listing-container-6">
        <p className="apartment-heading-6">Аренда жилья · {City()}</p>
        <div className="rental-property-listing-layout-6">
          <div className="apartment-listing-container1-6">
            <DynamicPropertyRenderer />
          </div>

          <div className="popular-searches-container-6">
            <p className="highlighted-heading-6">Часто ищут</p>
            <div className="featured-items-container-6">
              <Link to="/Filter?price=30000">
                <div className="room-card-container-6">
                  <img
                    src="./assets/image_2007ddfe.png"
                    className="room-thumbnail-image-6"
                  />
                  <p className="bold-heading-6">До 30 000 ₽</p>
                </div>
              </Link>
              <Link to="/Filter?rooms=3">
                <div className="room-card-container-6">
                  <img
                    src="./assets/image_cb29d078.png"
                    className="room-thumbnail-image-6"
                  />
                  <p className="bold-heading-6">3 - комнатные</p>
                </div>
              </Link>
              <Link to="/Filter?period=day">
                <div className="room-card-container-6">
                  <img
                    src="./assets/image_3aba8e3e.png"
                    className="room-thumbnail-image-6"
                  />
                  <p className="rental-heading-text-style-6">
                    Снять квартиру <br />
                    посуточно
                  </p>
                </div>
              </Link>
              <Link to="/Filter?type=Комната">
                <div className="room-card-container-6">
                  <img
                    src="./assets/image_d19520d7.png"
                    className="room-thumbnail-image-6"
                  />
                  <p className="bold-heading-6">Снять комнату</p>
                </div>
              </Link>
            </div>
          </div>

          <div className="join-now-section-6">
            <div className="join-us-section-6">
              <p className="join-us-heading-6">Присоединяйтесь к нам</p>
              <p className="property-description-text-6">
                Чтобы иметь доступ к прозрачному и безопасному функционалу для
                аренды с сдачи недвижимости
              </p>
              <Link to="/Registration">
                <Button className="join-button-style-6">
                  Присоединяйтесь сейчас
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RentalPropertySection;
