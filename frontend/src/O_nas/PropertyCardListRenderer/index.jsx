import { useCallback, useState } from "react";
import PropertyCard from "../PropertyCard";

import { mockData } from "../../mockData";
import "./style.css";

function PropertyCardListRenderer() {
  const propertyCardsData = mockData.propertyCardsData;

  const propertyCardStylesArray = [
    {
      textAlignmentStyle: "left",
      textLayoutPreferences: "32px",
      calculateFlexShrinkValue: 1,
    },
    {},
    {
      textAlignmentStyle: "left",
      textLayoutPreferences: "32px",
      calculateFlexShrinkValue: 1,
    },
  ];

  const [selected_propertyCardsData, setSelected_propertyCardsData] = useState(
    new Set([0, 2]),
  );

  const dynamicStyleConfigurations = useCallback((val) => {
    setSelected_propertyCardsData((prev) => {
      const newSelected = new Set(prev);
      if (newSelected.has(val)) {
        newSelected.delete(val);
      } else {
        newSelected.add(val);
      }
      return newSelected;
    });
  }, []);

  const isSelected_propertyCardsData = (index) =>
    selected_propertyCardsData.has(index);

  return (
    <div className="property-card-1">
      {Array.isArray(propertyCardsData) && propertyCardsData.length > 0 ? (
        propertyCardsData.map((data, index) => {
          const styleConfig = propertyCardStylesArray[index] || {};
          return (
            <PropertyCard
              {...data}
              key={index}
              dynamicStyleConfigurations={() =>
                dynamicStyleConfigurations(index)
              }
              selectedClassName_propertyCardsData={
                isSelected_propertyCardsData(index)
                  ? "property-description-container-1"
                  : ""
              }
              {...styleConfig}
            />
          );
        })
      ) : (
        <div>Информация отсутствует</div>
      )}
    </div>
  );
}

export default PropertyCardListRenderer;
