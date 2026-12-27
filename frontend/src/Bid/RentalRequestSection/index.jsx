import PassportSection from "../PassportSection";
import RequestDetailsView from "../RequestDetailsView";
import DataSenderWidget from "../DataSenderWidget";
import "./style.css";

function RentalRequestSection() {
  return (
    <div className="rental-request-form-container-8">
      <div className="rental-request-form-container1-8">
        <p className="rental-request-heading-text-style-8">Запрос на аренду</p>
        <div className="personal-details-form-8">
          <PassportSection />
          <RequestDetailsView />
          <DataSenderWidget />
        </div>
      </div>
    </div>
  );
}

export default RentalRequestSection;
