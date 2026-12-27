import {Heart} from "../../site"
import "./style.css";


function PropertyInfoComponent({
  apartmentDescription1,
  rentalRateInfo1,
  propertyDescriptionBloc1,
  containerAlignmentStyle1,
  boxSizingValue3,
  calculateLineHeightBasedOnTheme3,
  textAlignmentStyle3,
  dynamicWidthStyle3,
}) {
  return (
    <div className="apartment-info-container-6" style={{ alignSelf: containerAlignmentStyle1 }}>
      <p className="apartment-description-style-6">{apartmentDescription1}</p>
      <p className="apartment-rate-heading-6">{rentalRateInfo1}</p>
      <p
        className="property-description-style-6"
        style={{
          textAlign: textAlignmentStyle3,
          lineHeight: calculateLineHeightBasedOnTheme3,
          width: dynamicWidthStyle3,
          boxSizing: boxSizingValue3,
        }}
      >
        {propertyDescriptionBloc1}
      </p>
    </div>
  );
}

function DynamicPropertyDisplay({
  id,
  imgContent1,
  apartmentDescription1,
  rentalRateInfo1,
  propertyDescriptionBloc1,
  selectedClassName_propertyDataList1,
  handleDivClick,
  alignItemsFlexConfig,
  containerAlignmentStyle1,
  flexShrinkValueWithAlignItems1,
  flexShrinkAlignmentContainer1,
  boxSizingValue3,
  calculateLineHeightBasedOnTheme3,
  textAlignmentStyle3,
  dynamicWidthStyle3,
}) {
  return (
    <div
      onClick={handleDivClick}
      className={`${selectedClassName_propertyDataList1} apartment-card-container-6`}
    >
      <img className="apartment-card-image-6" src={imgContent1} />
      <div
        className="apartment-details-section-6"
        style={{
          alignItems: alignItemsFlexConfig,
          flexGrow: flexShrinkValueWithAlignItems1,
          flexShrink: flexShrinkAlignmentContainer1,
        }}
      >
        <div className="inner-wrapper-6">
          <Heart id={id} className="svg-container-6" />
        </div>
        <PropertyInfoComponent
          apartmentDescription1={apartmentDescription1}
          rentalRateInfo1={rentalRateInfo1}
          propertyDescriptionBloc1={propertyDescriptionBloc1}
          containerAlignmentStyle1={containerAlignmentStyle1}
          boxSizingValue3={boxSizingValue3}
          calculateLineHeightBasedOnTheme3={calculateLineHeightBasedOnTheme3}
          textAlignmentStyle3={textAlignmentStyle3}
          dynamicWidthStyle3={dynamicWidthStyle3}
        />
      </div>
    </div>
  );
}

export default DynamicPropertyDisplay;
