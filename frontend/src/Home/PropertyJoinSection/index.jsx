import { Button } from "@mui/base";
import GuestSelectionSection from "../GuestSelectionSection";
import RealEstateTrendsWidget from "../RealEstateTrendsWidget";
import "./style.css";
import { Link } from "react-router-dom";

function PropertyJoinSection() {
  return (
    <div className="guest-selection-container2">
      <div className="guest-selection-section">
        <GuestSelectionSection />
        <RealEstateTrendsWidget />
        <div className="popular-searches-container">
          <div className="join-us-section">
            <p className="highlighted-heading">Присоединяйтесь к нам</p>
            <p className="property-description-text-style">Чтобы иметь доступ к прозрачному и безопасному функционалу для аренды с сдачи недвижимости</p>
            {/* Button Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
            <Link to="/Registration">
              <Button className="join-button-style">Присоединяйтесь сейчас</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyJoinSection;
