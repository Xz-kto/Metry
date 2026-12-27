import { Input } from "@mui/base";
import "./style.css";

function HouseInfoSection() {
  return (
    <div className="real-estate-type-selector-house-2">
      <p className="announcement-title-style-house-2">О доме</p>
      <div className="vertical-centered-container1-house-2">
        <div className="text-wrapper-house-2">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input slotProps={{ root: { className: "flex-row-with-text-house-2" }, input: { className: "transparent-input-style-house-2", placeholder: "Год постройки", type: "text" } }} />
        </div>

        <div className="text-wrapper-house-2">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input slotProps={{ root: { className: "flex-row-with-text-house-2" }, input: { className: "transparent-input-style-house-2", placeholder: "Высота потолков, м", type: "text" } }} />
        </div>

        <div className="text-wrapper-house-2">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input slotProps={{ root: { className: "flex-row-with-text-house-2" }, input: { className: "transparent-input-style-house-2", placeholder: "Количество этажей", type: "text" } }} />
        </div>

        <div className="text-wrapper-house-2">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input slotProps={{ root: { className: "flex-row-with-text-house-2" }, input: { className: "transparent-input-style-house-2", placeholder: "Площадь, м2", type: "text" } }} />
        </div>

        <div className="text-wrapper-house-2">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input slotProps={{ root: { className: "flex-row-with-text-house-2" }, input: { className: "transparent-input-style-house-2", placeholder: "Количество комнат", type: "text" } }} />
        </div>
      </div>
    </div>
  );
}

export default HouseInfoSection;
