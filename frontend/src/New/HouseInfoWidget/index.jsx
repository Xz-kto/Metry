import { useState, forwardRef } from "react";
import { Select, Option, Input } from "@mui/base";
import "./style.css";

function HouseInfoWidget() {
  const [parkType, setParkType] = useState("");

  return (
    <div className="real-estate-type-selector-2">
      <p className="announcement-title-text-style-2">О доме</p>
      <div className="vertical-centered-container-2">
        <div className="auto-flex-container-2">
          <Input
            slotProps={{
              root: { className: "input-container-2" },
              input: {
                className: "transparent-input-style-2",
                placeholder: "Год постройки",
                type: "text",
              },
            }}
          />
        </div>

        <div className="auto-flex-container-2">
          <Input
            slotProps={{
              root: { className: "input-container-2" },
              input: {
                className: "transparent-input-style-2",
                placeholder: "Высота потолков, м",
                type: "text",
              },
            }}
          />
        </div>

        <div className="auto-flex-container-2">
          <Select
            value={parkType}
            onChange={(e, newValue) => setParkType(newValue)}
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
                    className={`select-box-with-options-2 ${className || ""}`}
                  >
                    {props.children}
                  </div>
                );
              }),
            }}
            renderValue={() => (
              <>
                <p className="transparent-input-style-2">
                  {parkType || "Тип парковки"}
                </p>
                <div className="flex-option-dropdown-2">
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
            <Option value="Наземная">Наземная</Option>
            <Option value="Подземная">Подземная</Option>
            <Option value="Многоуровневая">Многоуровневая</Option>
            <Option value="Уличная">Уличная</Option>
          </Select>
        </div>
      </div>
    </div>
  );
}

export default HouseInfoWidget;
