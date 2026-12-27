import { Input, Button } from "@mui/base";
import React, { useState } from "react";
import "./style.css";

function PasswordChangeForm({ onCancel }) {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div>
      <div className="password-input-wrapper-9">
        <Input
          slotProps={{
            root: { className: "flex-row-with-text-9" },
            input: {
              className: "transparent-input-style-9",
              placeholder: "Старый пароль",
              type: showPassword ? "text" : "password",
            },
          }}
        />
        <img
          src="./assets/image_f94f17bb.png"
          alt="Показать пароль"
          className="password-icon-inside-input-9"
          onClick={togglePasswordVisibility}
          style={{ cursor: "pointer" }}
        />
      </div>

      <div className="password-input-wrapper-9">
        <Input
          slotProps={{
            root: { className: "flex-row-with-text-9" },
            input: {
              className: "transparent-input-style-9",
              placeholder: "Новый пароль",
              type: showPassword ? "text" : "password",
            },
          }}
        />
        <img
          src="./assets/image_f94f17bb.png"
          alt="Показать пароль"
          className="password-icon-inside-input-9"
          onClick={togglePasswordVisibility}
          style={{ cursor: "pointer" }}
        />
      </div>

      <div className="password-input-wrapper-9">
        <Input
          slotProps={{
            root: { className: "flex-row-with-text-9" },
            input: {
              className: "transparent-input-style-9",
              placeholder: "Повтор пароля",
              type: showPassword ? "text" : "password",
            },
          }}
        />
        <img
          src="./assets/image_f94f17bb.png"
          alt="Показать пароль"
          className="password-icon-inside-input-9"
          onClick={togglePasswordVisibility}
          style={{ cursor: "pointer" }}
        />
      </div>

      <Button className="publish-button-9" onClick={onCancel}>
        Сохранить
      </Button>
    </div>
  );
}

function ProfileCard() {
  const [editMode, setEditMode] = useState(null);

  const [firstName, setFirstName] = useState("Гость");
  const [lastName, setLastName] = useState("Метры");
  const [birthDate, setBirthDate] = useState("Не указана");
  const [phone, setPhone] = useState("+Х (ХХХ) ХХХ - ХХ - ХХ");
  const [email, setEmail] = useState("example@mail.com");

  const handleSaveProfile = () => {
    setEditMode(null);
    // отправить обновлённые данные на сервер
  };

  const handleSavePassword = () => {
    setEditMode(null);
    // отправить новый пароль на сервер
  };

  return (
    <div className="profile-card1-9">
      <div className="profile-card2-9">
        <div className="profile-card-9">
          <img
            src="./assets/image_f0d8eabc.png"
            className="profile-image-container-9"
            alt="Профиль"
          />
          <div className="user-info-card-9">
            {editMode === "profile" ? (
              <>
                <div className="text-wrapper-9">
                  <Input
                    slotProps={{
                      root: { className: "flex-row-with-text-9" },
                      input: {
                        className: "transparent-input-style-9",
                        placeholder: "Фамилия",
                        value: lastName,
                        onChange: (e) => setLastName(e.target.value),
                      },
                    }}
                  />
                </div>
                <div className="text-wrapper-9">
                  <Input
                    slotProps={{
                      root: { className: "flex-row-with-text-9" },
                      input: {
                        className: "transparent-input-style-9",
                        placeholder: "Имя",
                        value: firstName,
                        onChange: (e) => setFirstName(e.target.value),
                      },
                    }}
                  />
                </div>
                <div className="text-wrapper-9">
                  <Input
                    slotProps={{
                      root: { className: "flex-row-with-text-9" },
                      input: {
                        className: "transparent-input-style-9",
                        placeholder: "Дата рождения",
                        value: birthDate,
                        onChange: (e) => setBirthDate(e.target.value),
                      },
                    }}
                  />
                </div>
                <div className="text-wrapper-9">
                  <Input
                    slotProps={{
                      root: { className: "flex-row-with-text-9" },
                      input: {
                        className: "transparent-input-style-9",
                        placeholder: "Номер телефона",
                        value: phone,
                        onChange: (e) => setPhone(e.target.value),
                      },
                    }}
                  />
                </div>
                <div className="text-wrapper-9">
                  <Input
                    slotProps={{
                      root: { className: "flex-row-with-text-9" },
                      input: {
                        className: "transparent-input-style-9",
                        placeholder: "Электронная почта",
                        value: email,
                        onChange: (e) => setEmail(e.target.value),
                      },
                    }}
                  />
                </div>
                <Button
                  onClick={handleSaveProfile}
                  className="publish-button-9"
                >
                  Сохранить
                </Button>
              </>
            ) : editMode === "password" ? (
              <PasswordChangeForm onCancel={() => setEditMode(null)} />
            ) : (
              <>
                <p className="hero-text-heading-9">
                  <span style={{ display: "flex", gap: "8px" }}>
                    <span>{lastName}</span>
                    <span>{firstName}</span>
                  </span>
                  {birthDate}
                </p>
                <div className="user-info-card1-9">
                  <p className="contact-info-text-9">
                    Номер телефона:
                    <br />
                    {phone}
                    <br />
                    Электронная почта:
                    <br />
                    {email}
                  </p>
                  <a href="#/Login" className="purple-heading-9">
                    Войти
                  </a>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="edit-buttons-container-9">
          <span
            className="user-profile-header-text-style-9 edit-button-block"
            onClick={() =>
              setEditMode(editMode === "profile" ? null : "profile")
            }
            style={{ cursor: "pointer" }}
          >
            {editMode === "profile" ? "Отмена" : "Редактировать"}
          </span>

          <span
            className="user-profile-header-text-style-9 edit-button-block"
            onClick={() =>
              alert("Смена пароля недоступна без подключения к серверу.")
            }
            style={{ cursor: "pointer" }}
          >
            {editMode === "password" ? "Отмена" : "Изменить пароль"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
