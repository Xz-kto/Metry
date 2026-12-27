import PaymentConfirmationView from "../PaymentConfirmationView";
import PaymentMethodSection from "../PaymentMethodSection";
import BookingSectionView from "../BookingSectionView";
import LivingDetailsSection from "../LivingDetailsSection";
import PaymentSection from "../PaymentSection";
import "./style.css";

function PaymentConfirmationLayout() {
  return (
    <div className="reservation-details-container-5">
      <div className="reservation-confirmation-section-5">
        <PaymentConfirmationView />
        <PaymentMethodSection />
        <BookingSectionView />
        <LivingDetailsSection />
        <PaymentSection />
      </div>
    </div>
  );
}

export default PaymentConfirmationLayout;
