import { cities, City, save } from "../site";
import { useState, forwardRef } from "react";
import { Select, Option } from "@mui/base";
import { Button } from "@mui/base";
import { Link } from "react-router-dom";
import SvgIcon1 from "./icons/SvgIcon1";
import "./style.css";

function UrbanPortal() {
  const city = City(),
    setCity = (city) => save({ city });

  return (
    <div className="main-content-container3">
      <div className="header-section">
        <div className="content-section-with-links">
          <Link to="/">
            <p className="majestic-heading">Метры</p>
          </Link>
          <Select
            value={city}
            onChange={(e, newValue) => setCity(newValue)}
            slotProps={{
              listbox: {
                style: {
                  listStyle: "none",
                  minHeight: "10px",
                  minWidth: "250px",
                  boxSizing: "border-box",
                  borderRadius: "5px",
                  paddingRight: "24px",
                  paddingLeft: "24px",
                  backgroundColor: "#232536",
                  color: "white",
                  font: "400 16px Inter, sans-serif",
                  lineHeight: "40px",
                  border: "2px solid rgba(255, 208, 80)",
                },
              },
            }}
            slots={{
              root: forwardRef((props, ref) => {
                const { className, ownerState, ...rest } = props;
                return (
                  <div {...rest} ref={ref} className="city-location-container">
                    {props.children}
                  </div>
                );
              }),
            }}
            renderValue={() => (
              <>
                <p className="brand-text">{city}</p>
                <SvgIcon1 className="svg-container" />
              </>
            )}
          >
            {["Все города", ...cities].map((c) => (
              <Option key={c} value={c}>
                {c}
              </Option>
            ))}
          </Select>
        </div>
        <div className="navigation-bar">
          <Link to="/O_nas">
            <p className="brand-text">О нас</p>
          </Link>
          <Link to="/New">
            <p className="brand-text">Разместить объявление</p>
          </Link>
          <Link to="/Profile">
            <Button className="personal-account-button">Личный кабинет</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default UrbanPortal;
