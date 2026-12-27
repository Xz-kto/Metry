import { useRef, useState } from "react";
import "./style.css";

function PassportSection() {
  const fileInputRef = useRef(null);
  const [uploadedImage, setUploadedImage] = useState(null);

  const handleClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const fileInputRef_1 = useRef(null);
  const [uploadedImage_1, setUploadedImage_1] = useState(null);

  const handleClick_1 = () => {
    fileInputRef_1.current.click();
  };

  const handleFileChange_1 = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImage_1(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const fileInputRef_2 = useRef(null);
  const [uploadedImage_2, setUploadedImage_2] = useState(null);

  const handleClick_2 = () => {
    fileInputRef_2.current.click();
  };

  const handleFileChange_2 = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImage_2(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="personal-documents-section-8">
      <p className="passport-title-text-style-8">Паспорт</p>
      <div className="personal-data-section-8">
        <div className="personal-data-container-8">
          <img
            src={uploadedImage || "./assets/image_cbcabc59.png"}
            alt="Личные данные"
            className={`profile-image-container-8 ${uploadedImage ? "uploaded" : ""}`}
          />
          <p className="personal-data-title-8">Личные данные</p>
          <div
            className="button-container-8"
            onClick={() =>
              alert("Загрузка документов недоступна. Не прикрепляйте паспорт.")
            }
            style={{ cursor: "pointer" }}
          >
            <p className="download-button-text-style-8">Загрузить</p>
          </div>
          <input
            disabled
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </div>

        <div className="personal-data-container-8">
          <img
            src={uploadedImage_1 || "./assets/image_6ed8ab44.png"}
            alt="Разворот с пропиской"
            className={`profile-image-container-8 ${uploadedImage_1 ? "uploaded" : ""}`}
          />
          <p className="header-title-text-style-8">
            Разворот с <br />
            пропиской
          </p>
          <div
            className="button-container-8"
            onClick={() =>
              alert("Загрузка документов недоступна. Не прикрепляйте паспорт.")
            }
            style={{ cursor: "pointer" }}
          >
            <p className="download-button-text-style-8">Загрузить</p>
          </div>
          <input
            disabled
            type="file"
            accept="image/*"
            ref={fileInputRef_1}
            onChange={handleFileChange_1}
            style={{ display: "none" }}
          />
        </div>

        <div className="personal-data-container-8">
          <img
            src={uploadedImage_2 || "./assets/image_a03026dd.png"}
            alt="Фото с паспортом"
            className={`profile-image-container-8 ${uploadedImage_2 ? "uploaded" : ""}`}
          />
          <p className="personal-data-title-8">Фото с паспортом</p>
          <div
            className="button-container-8"
            onClick={() =>
              alert("Загрузка документов недоступна. Не прикрепляйте паспорт.")
            }
            style={{ cursor: "pointer" }}
          >
            <p className="download-button-text-style-8">Загрузить</p>
          </div>
          <input
            disabled
            type="file"
            accept="image/*"
            ref={fileInputRef_2}
            onChange={handleFileChange_2}
            style={{ display: "none" }}
          />
        </div>
      </div>
    </div>
  );
}

export default PassportSection;
