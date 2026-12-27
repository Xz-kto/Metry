import "./style.css";

function PropertyCard({
  imgContent,
  dynamicStyleConfigurations,
  propertyDescription,
  selectedClassName_propertyCardsData,
  calculateFlexShrinkValue,
  textLayoutPreferences,
  textAlignmentStyle,
}) {
  return (
    <div
      onClick={dynamicStyleConfigurations}
      className={`${selectedClassName_propertyCardsData} property-description-container2-1`}
    >
      <img
        alt=""
        className="property-description-container1-1"
        src={imgContent}
      />
      <p
        className="property-description-style-1"
        style={{
          textAlign: textAlignmentStyle,
          lineHeight: textLayoutPreferences,
          flexShrink: calculateFlexShrinkValue,
        }}
      >
        {propertyDescription}
      </p>
    </div>
  );
}

export default PropertyCard;
