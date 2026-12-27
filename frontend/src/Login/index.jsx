import { Link } from "react-router-dom";
import { Button, Input } from "@mui/base";
import { useState } from "react";
import "./style.css";

function UserAccessPanel() {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="login-section-4">
      <div className="auth-container-4">
        <div className="full-width-container-4">
          <p className="login-heading-4">Вход</p>
          <Link to="/Registration">
            <p className="registration-title-4">Регистрация</p>
          </Link>
        </div>

        <div className="login-form-container-4">
          <div className="password-section-4">
            <div className="text-wrapper-4">
              {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
              <Input disabled slotProps={{ root: { className: "flex-row-container-4" }, input: { className: "transparent-input-style-4", placeholder: "Email", type: "text" } }} />
            </div>

            <div className="password-input-wrapper-4">
              <Input disabled
                slotProps={{
                  root: { className: "flex-row-container-password-4" },
                  input: {
                    className: "transparent-input-style-4",
                    placeholder: "Пароль",
                    type: showPassword ? "text" : "password",
                  },
                }}
              />
              <img
                src="./assets/image_f94f17bb.png"
                alt="Показать пароль"
                className="password-icon-inside-input-4 "
                onClick={togglePasswordVisibility}
                style={{ cursor: "pointer" }}
              />
            </div>
          </div>

          {/* Button Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Button onClick={()=>alert("Авторизация на сервере пока недоступна.")} className="login-button-4">Войти</Button>
        </div>
      </div>
    </div>
  );
}

export default UserAccessPanel;
