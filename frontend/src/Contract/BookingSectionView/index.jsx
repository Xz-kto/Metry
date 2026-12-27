import {useStateData,useParams} from "../../site"
import { Input } from "@mui/base";
import "./style.css";

function BookingSectionView() { const trip=useStateData().trips[useParams().get("trip")]
  return (
    <div className="payment-methods-container-5">
      <p className="confirmation-title-5">Информация о бронировании</p>
      <div className="vertical-centered-layout-5">
        <div className="auto-flex-container-5">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input defaultValue={trip?.guests} slotProps={{ root: { className: "flex-container-with-text-5" }, input: { className: "transparent-input-style-5", placeholder: "Количество гостей", type: "text" } }} />
        </div>

        <div className="auto-flex-container-5">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input defaultValue={trip?.a} slotProps={{ root: { className: "flex-container-with-text-5" }, input: { className: "transparent-input-style-5", placeholder: "Дата заезда", type: "text" } }} />
        </div>

        <div className="auto-flex-container-5">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input defaultValue={trip?.count} slotProps={{ root: { className: "flex-container-with-text-5" }, input: { className: "transparent-input-style-5", placeholder: "Количество периодов (суток или месяцев)", type: "text" } }} />
        </div>
      </div>
    </div>
  );
}

export default BookingSectionView;
