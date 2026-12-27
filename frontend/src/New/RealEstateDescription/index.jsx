import "./style.css";

function RealEstateDescription() {
  return (
    <div className="real-estate-type-selector-2">
      <p className="announcement-title-text-style-2">Описание</p>
      <div className="property-description-container-2">
        {/* Текстовое поле для ввода описания */}
        <textarea
          className="property-description-textarea-2"
          placeholder="Расскажите о недвижимости"
        />
      </div>
    </div>
  );
}

export default RealEstateDescription;
