import "./style.css";

function PaymentMethodSection() {
  return (
    <div className="payment-methods-container-5">
      <p className="confirmation-title-5">Способ оплаты</p>
      <div className="payment-options-container-5">
        <div className="online-payment-section-5">
          <img src="./assets/image_6265d459.png" className="bank-app-icon-5" />
          <div className="bank-app-info-container-5">
            <p className="bank-app-title-5">СБП</p>
            <p className="bank-app-description-text-style-5">
              Приложение банка
            </p>
          </div>
        </div>

        <div className="online-payment-section-5">
          <img src="./assets/image_8e80dd80.png" className="bank-app-icon-5" />
          <div className="bank-app-info-container-5">
            <p className="bank-app-title-5">Картой онлайн</p>
            <p className="bank-app-description-text-style-5">
              Зарубежные банки
            </p>
          </div>
        </div>

        <div className="online-payment-section-5">
          <img src="./assets/image_10a35fc8.png" className="bank-app-icon-5" />
          <div className="bank-app-info-container-5">
            <p className="bank-app-title-5">Картой онлайн</p>
            <p className="bank-app-description-text-style-5">
              Российские банки
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentMethodSection;
