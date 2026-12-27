import { useState, forwardRef } from "react";
import { Select, Option, Input } from "@mui/base";
import SvgIcon1 from "./icons/SvgIcon1";
import "./style.css";

function AddressSection() {
  const [city, setCity] = useState("Екатеринбург");
  const [district, setDistrict] = useState("");

  return (
    <div className="address-container-2">
      <div className="location-card-2">
        <p className="address-heading-2">Адрес</p>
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
                border: "1px solid rgba(109, 110, 118, 0.5)",
                borderRadius: "5px",
                paddingRight: "24px",
                paddingLeft: "24px",
                backgroundColor: "#fff",
                color: "#232536",
                font: "400 16px Inter, sans-serif",
                lineHeight: "40px",
              },
            },
          }}
          slots={{
            root: forwardRef((props, ref) => {
              const { className, ownerState, ...rest } = props;
              return (
                <div {...rest} ref={ref} className="info-panel-2">
                  {props.children}
                </div>
              );
            }),
          }}
          renderValue={() => (
            <>
              <p className="city-title-2">{city}</p>
              <SvgIcon1 className="svg-container1-2" />
            </>
          )}
        >
          <Option value="Екатеринбург">Екатеринбург</Option>
          <Option value="Москва">Москва</Option>
          <Option value="Санкт-Петербург">Санкт-Петербург</Option>
        </Select>
      </div>

      <div className="vertical-spacing-container-2">
        <Input
          slotProps={{
            root: { className: "input-container-2" },
            input: {
              className: "transparent-input-style-2",
              placeholder: "Улица",
              type: "text",
            },
          }}
        />
      </div>

      <div className="district-selector-container-2">
        <Select
          value={district}
          onChange={(e, newValue) => setDistrict(newValue)}
          slotProps={{
            listbox: {
              style: {
                listStyle: "none",
                minHeight: "10px",
                minWidth: "250px",
                boxSizing: "border-box",
                border: "1px solid rgba(109, 110, 118, 0.5)",
                borderRadius: "5px",
                paddingRight: "24px",
                paddingLeft: "24px",
                backgroundColor: "#fff",
                color: "#232536",
                font: "400 16px Inter, sans-serif",
                lineHeight: "40px",
              },
            },
          }}
          slots={{
            root: forwardRef((props, ref) => {
              const { className, ownerState, ...rest } = props;
              return (
                <div
                  {...rest}
                  ref={ref}
                  className={`district-selector-root-2 ${className || ""}`}
                >
                  {props.children}
                </div>
              );
            }),
          }}
          renderValue={() => (
            <>
              <p className="transparent-input-style-2">{district || "Район"}</p>
              <div className="district-selector-icon-wrapper-2">
                <svg
                  fill="none"
                  viewBox="0 0 12 8"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2,2l4,4l4,-4"
                    stroke="black"
                    strokeLinecap="square"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </>
          )}
        >
          <Option value="Южный">Южный</Option>
          <Option value="Северный">Северный</Option>
          <Option value="Восточный">Восточный</Option>
          <Option value="Западный">Западный</Option>
        </Select>
      </div>
    </div>
  );
}

export default AddressSection;
