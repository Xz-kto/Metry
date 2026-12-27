import { Link } from "react-router-dom";
import { useState } from "react";
import { Input, Button } from "@mui/base";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import "./style.css";

function UserAccessPanel() {
  const [showPassword, setShowPassword] = useState(false);
  const [date, setDate] = useState(null);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="registration-form-container2-3">
      <div className="registration-form-container1-3">
        <div className="hierarchical-text-container-3">
          <p className="registration-title1-3">Регистрация</p>
          <Link to="/Login">
            <p className="registration-title-3">Вход</p>
          </Link>
        </div>

        <div className="registration-form-container-3">
          <div className="hierarchical-text-container-3">
            <Input
              disabled
              slotProps={{
                root: { className: "flex-row-with-text-icon-3" },
                input: {
                  className: "transparent-input-style-3",
                  placeholder: "Имя",
                  type: "text",
                },
              }}
            />
          </div>

          <div className="hierarchical-text-container-3">
            <Input
              disabled
              slotProps={{
                root: { className: "flex-row-with-text-icon-3" },
                input: {
                  className: "transparent-input-style-3",
                  placeholder: "Фамилия",
                  type: "text",
                },
              }}
            />
          </div>

          <div className="hierarchical-text-container-3">
            <div className="select-with-options-styled-3">
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  disabled
                  value={date}
                  onChange={(newValue) => setDate(newValue)}
                  format="Дата рождения - DD.MM.YYYY"
                  slotProps={{
                    textField: {
                      variant: "standard",
                      InputProps: {
                        disableUnderline: true,
                      },
                      fullWidth: true,
                      className: "transparent-input-style-3",
                    },
                  }}
                  renderInput={(params) => (
                    <div>
                      <input {...params} />
                      <CalendarMonthIcon
                        className="calendar-icon"
                        style={{ color: "black", fontSize: "20px" }}
                      />
                    </div>
                  )}
                />
              </LocalizationProvider>
            </div>
          </div>

          <div className="hierarchical-text-container-3">
            <Input
              disabled
              slotProps={{
                root: { className: "flex-row-with-text-icon-3" },
                input: {
                  className: "transparent-input-style-3",
                  placeholder: "Телефон",
                  type: "text",
                },
              }}
            />
          </div>

          <div className="hierarchical-text-container-3">
            <Input
              disabled
              slotProps={{
                root: { className: "flex-row-with-text-icon-3" },
                input: {
                  className: "transparent-input-style-3",
                  placeholder: "Email",
                  type: "text",
                },
              }}
            />
          </div>

          <div className="password-input-wrapper-3">
            <Input
              disabled
              slotProps={{
                root: { className: "flex-row-with-text-icon-3" },
                input: {
                  className: "transparent-input-style-3",
                  placeholder: "Пароль",
                  type: showPassword ? "text" : "password",
                },
              }}
            />
            <img
              src="./assets/image_f94f17bb.png"
              alt="Показать пароль"
              className="password-icon-inside-input-3"
              onClick={togglePasswordVisibility}
              style={{ cursor: "pointer" }}
            />
          </div>

          <div className="password-input-wrapper-3">
            <Input
              disabled
              slotProps={{
                root: { className: "flex-row-with-text-icon-3" },
                input: {
                  className: "transparent-input-style-3",
                  placeholder: "Повтор пароля",
                  type: showPassword ? "text" : "password",
                },
              }}
            />
            <img
              src="./assets/image_f94f17bb.png"
              alt="Показать пароль"
              className="password-icon-inside-input-3"
              onClick={togglePasswordVisibility}
              style={{ cursor: "pointer" }}
            />
          </div>

          <Button
            onClick={() => alert("Авторизация на сервере пока недоступна.")}
            className="register-button-style-3"
          >
            Зарегистрироваться
          </Button>
        </div>
      </div>
    </div>
  );
}

export default UserAccessPanel;
