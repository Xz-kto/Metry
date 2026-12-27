import { useTrips, decide } from "../../reservations";
import { useState } from "react";
import { Button } from "@mui/base";
import { Link } from "react-router-dom";
import "./style.css";

function CombinedRentalRequests({ requests, listings }) {
  const [expandedIndexes, setExpandedIndexes] = useState([]);

  const toggleDetails = (index) => {
    setExpandedIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  const hasRequests = requests?.length > 0;
  const hasListings = listings?.length > 0;

  return (
    <div className="booking-card-container-11">
      <p className="main-heading-style-11">Запросы на аренду</p>

      {hasRequests || hasListings ? (
        <>
          {/* Блок 1 — Запросы */}
          {hasRequests &&
            requests.map((request, index) => {
              const isExpanded = expandedIndexes.includes(index);
              return (
                <div
                  key={`request-${index}`}
                  className="single-booking-block-11"
                >
                  {/* Недвижимость */}
                  <div className="property-card4-11">
                    <div className="property-card1-11">
                      <img
                        src={request.propertyInfo.imgContent}
                        className="image-container-styles-11"
                        alt="property"
                      />
                    </div>
                    <div className="property-card3-11">
                      <p
                        className="buttion-text-style-13"
                        style={{ cursor: "pointer" }}
                        onClick={() => toggleDetails(index)}
                      >
                        {isExpanded ? "Свернуть" : "Подробнее"}
                      </p>
                      <p className="purple-heading-11">
                        {request.propertyInfo.description1}
                      </p>
                      <p className="rental-price-heading-11">
                        {request.propertyInfo.description2}
                      </p>
                      <p className="location-description-text-style-11">
                        {request.propertyInfo.description3}
                      </p>
                    </div>
                  </div>

                  {/* Раскрываемые блоки */}
                  {isExpanded && (
                    <>
                      {/* Паспорт */}
                      <div className="details-owner-wrapper-12">
                        <p className="detail-title-bold-11">Паспорт</p>
                        <div className="vertical-margin-top-12">
                          {request.passportInfo.map((item) => (
                            <div key={item.id}>
                              <img
                                src={item.image}
                                className="image-container-12"
                                alt=""
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Детали и кнопки */}
                      <div className="details-owner-wrapper-11">
                        <div className="details-section-11">
                          <p className="detail-title-bold-11">Детали</p>
                          <div className="reservation-section-11">
                            {request.imageReservationBlockDataList.map(
                              (item) => (
                                <div
                                  key={item.id}
                                  className="reservation-card-11"
                                >
                                  <img
                                    alt=""
                                    className="image-text-pair-11"
                                    src={item.imgContent}
                                  />
                                  <p className="reservation-details-and-user-name-style-11">
                                    {item.reservationDetails}
                                  </p>
                                </div>
                              ),
                            )}
                          </div>
                        </div>

                        <div className="rental-conditions-section-12">
                          <div className="vertical-button-group-12">
                            <Button
                              onClick={() => decide(request.i, "approved")}
                              className="approval-button-12"
                            >
                              Одобрить
                            </Button>
                            <Button
                              onClick={() => decide(request.i, "declined")}
                              className="approval-button1-12"
                            >
                              Отказать
                            </Button>
                          </div>
                          <div className="rental-comment-section-12">
                            <textarea
                              className="rental-comment-reason-12"
                              placeholder="Комментарий по условиям аренды/причине отказа"
                            />
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}

          {/* Блок 2 — Объявления */}
          {hasListings &&
            listings.map((listing, index) => (
              <div key={`listing-${index}`} className="single-booking-block-11">
                <div className="property-card4-11">
                  <div className="property-card1-11">
                    <img
                      src={listing.image}
                      className="image-container-styles-11"
                      alt="apartment"
                    />
                  </div>
                  <div className="property-card3-11">
                    <p className="purple-heading-11">{listing.title}</p>
                    <p className="rental-price-heading-11">{listing.price}</p>
                    <p className="location-description-text-style-11">
                      {listing.description}
                    </p>
                    <div className="status-info-bar-13">
                      <p className="status-label-13">Статус:</p>
                      <p className="approval-status-text-style-13">
                        {listing.status}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="details-owner-wrapper-11">
                  <div className="details-section-11">
                    <p className="owner-comment-text-style1-13">
                      Комментарий владельца
                    </p>
                    <p className="owner-comment-text-style-13">
                      {listing.ownerComment}
                    </p>
                    {["на рассмотрении", "одобрен"].includes(
                      listing.status,
                    ) && (
                      <Button
                        className="approval-button1-12"
                        onClick={() => decide(listing.i, "cancelled")}
                      >
                        Отменить
                      </Button>
                    )}
                  </div>
                  {listing.status === "одобрен" && (
                    <Link
                      to={"/Contract?id=" + listing.id + "&trip=" + listing.i}
                    >
                      <Button className="approval-button-12">
                        Перейти к оформлению договора
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            ))}
        </>
      ) : (
        <p className="no-bookings-text-11">Запросы отсутствуют</p>
      )}
    </div>
  );
}

function App() {
  const listings = useTrips(),
    requests = listings.filter((t) => t.status === "на рассмотрении");
  return <CombinedRentalRequests requests={requests} listings={listings} />;
}

export default App;
