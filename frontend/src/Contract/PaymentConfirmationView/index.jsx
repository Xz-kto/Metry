import {useHome,rate,pic} from "../../site"
import "./style.css";

function PaymentConfirmationView() {const h=useHome()
  return (
    <div className="confirmation-payment-section-5">
      <p className="confirmation-title-5">Подтверждение и оплата</p>
      <div className="apartment-card-5">
        <img src={pic(h)} className="image-container-5" />
        <div className="apartment-card-details-5">
          <p className="purple-text-heading-5">{h.title}</p>
          <p className="standout-heading-5">{rate(h)}</p>
          <p className="elegant-text-snippet-5">
            {h.description}</p>
        </div>
      </div>
    </div>
  );
}

export default PaymentConfirmationView;
