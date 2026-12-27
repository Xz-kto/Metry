import { Button } from "@mui/base";
import { useRef } from "react";
import "./style.css";

function PhotoSelector() {
  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const files = event.target.files;
    event.target.nextElementSibling.textContent = files.length
      ? "Выбрано: " + files.length
      : "Выберите фотографии";
  };

  return (
    <div className="real-estate-type-selector-2">
      <p className="announcement-title-text-style-2">Фото</p>
      <div className="photo-upload-container-2">
        {/* Скрытое поле для выбора файлов */}
        <input
          type="file"
          multiple
          accept="image/*"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
        {/* Кнопка для открытия окна выбора файлов */}
        <Button className="photo-upload-button-2" onClick={handleButtonClick}>
          Выберите фотографии
        </Button>
        <p className="select-dropdown-style-2">
          Первая фотография станет обложкой
        </p>
      </div>
    </div>
  );
}

export default PhotoSelector;
