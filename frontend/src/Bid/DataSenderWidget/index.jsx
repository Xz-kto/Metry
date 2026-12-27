import { book } from "../../reservations";
import { useHome } from "../../site";
import { useState } from "react";
import "./style.css";

function DataSenderWidget() {
  const h = useHome();
  const [consentGiven, setConsentGiven] = useState(false);

  const toggleConsent = () => {
    setConsentGiven((prev) => !prev);
  };

  return (
    <div className="details-container-8">
      <div className="personal-documents-section-8">
        <p className="passport-title-text-style-8">Хранение заявки</p>
        <div className="consent-text-container-8">
          <div
            className={`consent-checkbox-container-8 ${consentGiven ? "checked" : ""}`}
            onClick={toggleConsent}
          >
            {consentGiven && <span className="checkmark-8">✔</span>}
          </div>
          <p className="consent-text-display-style-8">
            Сохранить только в этом браузере
          </p>
        </div>
      </div>

      <div className="submit-button-container-8">
        <div
          role="button"
          tabIndex={0}
          onClick={() =>
            consentGiven
              ? book(h)
              : alert("Подтвердите сохранение заявки в браузере.")
          }
          className="center-aligned-submit-btn-8"
        >
          <p className="download-button-text-style-8">Отправить</p>
        </div>
      </div>
    </div>
  );
}

export default DataSenderWidget;
