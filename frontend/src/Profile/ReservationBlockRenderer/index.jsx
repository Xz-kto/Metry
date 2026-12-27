import { useTrips } from "../../reservations";
import "./style.css";

function ReservationBlockRenderer() {
  const bookings = useTrips().filter((t) => t.status === "одобрен");
  return (
    <div className="booking-card-container-10">
      <p className="main-heading-style-10">Бронирования</p>

      {bookings?.length > 0 ? (
        bookings.map((booking, index) => (
          <div key={index} className="single-booking-block-10">
            {/* Блок 1 — карточка недвижимости */}
            <div className="property-card4-10">
              <div className="property-card1-10">
                <img
                  src={booking.propertyInfo.imgContent}
                  className="image-container-styles-10"
                  alt="property"
                />
              </div>
              <div className="property-card3-10">
                <p className="purple-heading-10">
                  {booking.propertyInfo.description1}
                </p>
                <p className="rental-price-heading-10">
                  {booking.propertyInfo.description2}
                </p>
                <p className="location-description-text-style-10">
                  {booking.propertyInfo.description3}
                </p>
              </div>
            </div>

            <div className="details-owner-wrapper-10">
              {/* Блок 2 — детали */}
              <div className="details-section-10">
                <p className="detail-title-bold-10">Детали</p>
                <div className="reservation-section-10">
                  {booking.imageReservationBlockDataList.map((item) => (
                    <div key={item.id} className="reservation-card-10">
                      <img
                        alt=""
                        className="image-text-pair-10"
                        src={item.imgContent}
                      />
                      <p className="reservation-details-and-user-name-style-10">
                        {item.reservationDetails}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Блок 3 — владелец */}
              <div className="owner-section-10">
                <p className="detail-title-bold-10">Владелец</p>
                <div className="reservation-section-10">
                  {booking.imageReservationBlockDataList1.map((item) => (
                    <div key={item.id} className="reservation-card-10">
                      <img
                        alt=""
                        className="image-text-pair-10"
                        src={item.imgContent1}
                      />
                      <p className="reservation-details-and-user-name-style-10">
                        {item.currentUserFullName}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p className="no-bookings-text-10">Бронирования отсутствуют</p>
      )}
    </div>
  );
}

export default ReservationBlockRenderer;
