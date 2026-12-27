import PropertyCardListRenderer from "../PropertyCardListRenderer";
import "./style.css";

function RealEstateInfoBlock1() {
  return (
    <div className="realty-service-info-container-1">
      <p className="standout-heading-1">
        Ищете жильё? Сдаёте квартиру? Всё просто с Метры!
      </p>
      <p className="metro-text-style-1">
        Метры — это онлайн-сервис для аренды недвижимости по всей России.
        <br />С нами вы легко:
      </p>
      <PropertyCardListRenderer />
      <p className="metro-text-style-1">
        Для жизни, работы, учёбы или отдыха — мы подберём подходящий вариант.
        <br />
        Метры — аренда недвижимости без лишних хлопот.
      </p>
    </div>
  );
}

export default RealEstateInfoBlock1;
