import RealEstateServiceWidget from "../RealEstateServiceWidget";
import PropertyJoinSection from "../PropertyJoinSection";
import "./style.css";

function RealEstateSection() {
  return (
    <div className="main-content-container">
      <RealEstateServiceWidget />
      <PropertyJoinSection />
    </div>
  );
}

export default RealEstateSection;
