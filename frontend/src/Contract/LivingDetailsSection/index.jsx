import { Input } from "@mui/base";
import "./style.css";

function LivingDetailsSection() {
  return (
    <div className="payment-methods-container-5">
      <p className="confirmation-title-5">Детали проживания</p>
      <div className="vertical-centered-column-5">
        <div className="auto-flex-container-5">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input slotProps={{ root: { className: "flex-container-with-text-5" }, input: { className: "transparent-input-style-5", placeholder: "Время заезда", type: "text" } }} />
        </div>

        <div className="auto-flex-container-5">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input slotProps={{ root: { className: "flex-container-with-text-5" }, input: { className: "transparent-input-style-5", placeholder: "Время отъезда", type: "text" } }} />
        </div>
      </div>
    </div>
  );
}

export default LivingDetailsSection;
