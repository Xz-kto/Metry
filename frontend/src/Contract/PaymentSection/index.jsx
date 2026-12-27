import {useStateData,useParams,money} from "../../site"
import { Button } from "@mui/base";
import "./style.css";

function PaymentSection() {const t=useStateData().trips[useParams().get("trip")]
  return (
    <div className="payment-methods-container-5">
      <div className="confirmation-payment-section-5">
        <p className="confirmation-title-5">Стоимость</p>
        <div className="cost-periods-container-5">
          <p className="cost-summary-heading-5">Стоимость проживания {t?money(t.amount):""}</p>
        </div>
      </div>

      {/* Button Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
      <Button onClick={()=>alert("Онлайн-оплата пока недоступна.")} className="payment-button-5">Оплатить</Button>
    </div>
  );
}

export default PaymentSection;
