import { useState } from "react";
import NewListingSection from "../NewListingSection";
import RealEstateSection from "../RealEstateSection";
import AddressSection from "../AddressSection";
import HouseInfoWidget from "../HouseInfoWidget";
import ApartmentOverviewView from "../ApartmentOverviewView";
import PhotoSelector from "../PhotoSelector";
import RealEstateDescription from "../RealEstateDescription";
import PublishSection from "../PublishSection";
import HouseInfoSectionHouse from "../HouseInfoSectionHouse";
import "./style.css";

function RealEstateListingView() {
  const [selectedType, setSelectedType] = useState("apartment"),
    [period, choose] = useState("month");

  return (
    <div className="realty-form-container1-2">
      <div className="realty-form-container-2">
        <NewListingSection period={period} choose={choose} />
        <RealEstateSection kind={selectedType} onSelectType={setSelectedType} />
        <AddressSection />

        {selectedType !== "house" && (
          <>
            <HouseInfoWidget />
            <ApartmentOverviewView />
          </>
        )}
        {selectedType === "house" && <HouseInfoSectionHouse />}

        <PhotoSelector />
        <RealEstateDescription />
        <PublishSection kind={selectedType} period={period} />
      </div>
    </div>
  );
}

export default RealEstateListingView;
