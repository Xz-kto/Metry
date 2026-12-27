import { Input } from "@mui/base";
import "./style.css";

function RequestDetailsView() {
  return (
    <div className="details-container-8">
      <p className="passport-title-text-style-8">Детали заявки</p>
      <div className="vertical-centered-column-container-8">
        <div className="content-wrapper-8">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input slotProps={{ root: { className: "flex-row-with-icon-8" }, input: { className: "transparent-input-style-8", placeholder:"Дата заезда", "aria-label":"Дата заезда",type:"date" } }} />
        </div>

        <div className="content-wrapper-8">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input slotProps={{ root: { className: "flex-row-with-icon-8" }, input: { className: "transparent-input-style-8", placeholder: "Количество периодов (суток или месяцев)", type:"number",min:1 } }} />
        </div>

        <div className="content-wrapper-8">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input slotProps={{ root: { className: "flex-row-with-icon-8" }, input: { className: "transparent-input-style-8", placeholder: "Количество гостей", type:"number",min:1 } }} />
        </div>
      </div>
    </div>
  );
}

export default RequestDetailsView;
