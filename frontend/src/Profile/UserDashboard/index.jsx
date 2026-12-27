import ProfileCard from "../ProfileCard";
import "./style.css";

function UserDashboard({ onSelectPage, selectedPage }) {
  const handleSelect = (page) => {
    onSelectPage(page);
  };

  return (
    <div className="user-profile-panel-9">
      <ProfileCard />
      <div className="navigation-links-container-9">
        <div onClick={() => handleSelect("my_ads")}>
          <div
            className={`announcement-container-9 ${selectedPage === "my_ads" ? "announcement-container-selected-9" : ""}`}
          >
            <p
              className={`announcement-title-9 ${selectedPage === "my_ads" ? "announcement-title-selected-9" : ""}`}
            >
              Мои объявления
            </p>
          </div>
        </div>
        <div onClick={() => handleSelect("favorites")}>
          <div
            className={`favorite-card-9 ${selectedPage === "favorites" ? "favorite-card-selected-9" : ""}`}
          >
            <p
              className={`highlighted-text-block-9 ${selectedPage === "favorites" ? "highlighted-text-block-selected-9" : ""}`}
            >
              Избранное
            </p>
          </div>
        </div>
        <div onClick={() => handleSelect("bookings")}>
          <div
            className={`highlighted-box-9 ${selectedPage === "bookings" ? "highlighted-box-selected-9" : ""}`}
          >
            <p
              className={`highlighted-text-block-9 ${selectedPage === "bookings" ? "highlighted-text-block-selected-9" : ""}`}
            >
              Бронирования
            </p>
          </div>
        </div>
        <div onClick={() => handleSelect("rental_requests")}>
          <div
            className={`rental-request-card-9 ${selectedPage === "rental_requests" ? "rental-request-card-selected-9" : ""}`}
          >
            <p
              className={`highlighted-text-block-9 ${selectedPage === "rental_requests" ? "highlighted-text-block-selected-9" : ""}`}
            >
              Запросы на аренду
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
