import ApartmentListingView from "../ApartmentListingView";
import RelatedListingsSection from "../RelatedListingsSection";
import { Link } from "react-router-dom";
import { Button } from "@mui/base";
import "./style.css";

function FeatureSectionWithJoinUs() {
  return (
    <div className="join-us-section-7">
      <div className="rental-listing-card-7">
        <div className="property-card-view-7">
          <ApartmentListingView />
          <RelatedListingsSection />
        </div>

        <div className="join-us-section1-7">
          <p className="join-us-heading-7">Присоединяйтесь к нам</p>
          <p className="property-description-text-7">
            Чтобы иметь доступ к прозрачному и безопасному функционалу для
            аренды с сдачи недвижимости
          </p>
          <Link to="/Registration">
            <Button className="join-button-style-7">
              Присоединяйтесь сейчас
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default FeatureSectionWithJoinUs;
