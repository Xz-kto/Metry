import { Input } from "@mui/base";
import "./style.css";

function ApartmentOverviewView() {
  return (
    <div className="real-estate-type-selector-2">
      <p className="announcement-title-text-style-2">О квартире</p>
      <div className="vertical-centered-container-2">
        <div className="auto-flex-container-2">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input slotProps={{ root: { className: "input-container-2" }, input: { className: "transparent-input-style-2", placeholder: "Количество комнат", type: "text" } }} />
        </div>

        <div className="auto-flex-container-2">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input slotProps={{ root: { className: "input-container-2" }, input: { className: "transparent-input-style-2", placeholder: "Площадь, м2", type: "text" } }} />
        </div>

        <div className="floor-counter-container-2">
          <p className="select-dropdown-style-2">Этаж</p>
          <Input
            slotProps={{
              root: { className: "floor-info-container-2" },
              input: {
                className: "transparent-input-style-2",
                type: "text",
              },
            }}
          />
          <p className="select-dropdown-style-2">из</p>
          <Input
            slotProps={{
              root: { className: "floor-info-container-2" },
              input: {
                className: "transparent-input-style-2",
                type: "text",
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default ApartmentOverviewView;
