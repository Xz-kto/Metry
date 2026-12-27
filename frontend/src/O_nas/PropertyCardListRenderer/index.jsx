import { useCallback, useState } from "react";
import PropertyCard from "../PropertyCard";
import { theme } from "../../theme";
import { mockData } from "../../mockData";
import "./style.css";

function PropertyCardListRenderer() {
  const propertyCardsData = mockData.propertyCardsData;

  const propertyCardStylesArray = [
    { textAlignmentStyle: theme.others.TEXT_ALIGN_32A007, textLayoutPreferences: theme.others.LINE_HEIGHT_17F8A7, calculateFlexShrinkValue: theme.others.FLEX_SHRINK_31 },
    { calculateFlexShrinkValue: theme.others.FLEX_SHRINK_30 },
    { textAlignmentStyle: theme.others.TEXT_ALIGN_32A007, textLayoutPreferences: theme.others.LINE_HEIGHT_17F8A7, calculateFlexShrinkValue: theme.others.FLEX_SHRINK_31 },
  ];

  const [selected_propertyCardsData, setSelected_propertyCardsData] = useState(new Set([0, 2]));

  const dynamicStyleConfigurations = useCallback(
    (val) => {
      setSelected_propertyCardsData((prev) => {
        const newSelected = new Set(prev);
        if (newSelected.has(val)) {
          newSelected.delete(val);
        } else {
          newSelected.add(val);
        }
        return newSelected;
      });
    },
    []
  );

  const isSelected_propertyCardsData = (index) => selected_propertyCardsData.has(index);

  return (
    <div className="property-card-1">
      {Array.isArray(propertyCardsData) && propertyCardsData.length > 0 ? (
        propertyCardsData.map((data, index) => {
          const styleConfig = propertyCardStylesArray[index] || {};
          return (
            <PropertyCard
              {...data}
              key={index}
              dynamicStyleConfigurations={() => dynamicStyleConfigurations(index)}
              selectedClassName_propertyCardsData={isSelected_propertyCardsData(index) ? "property-description-container-1" : ""}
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
