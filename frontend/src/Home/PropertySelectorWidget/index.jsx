import { City, all } from "../../site";
import { useState, forwardRef } from "react";
import { Select, Option } from "@mui/base";
import "./style.css";

import { useEffect } from "react";
function PropertySelectorWidget({ setQuery }) {
  const city = City(),
    districts = [
      ...new Set(
        all()
          .filter((h) => city === "Все города" || h.city === city)
          .map((h) => h.district),
      ),
    ].sort();
  const [propertyType, setPropertyType] = useState("");
  const [rooms, setRooms] = useState("");
  const [price, setPrice] = useState("");
  const [district, setDistrict] = useState("");
  useEffect(
    () =>
      setQuery(
        new URLSearchParams({
          type: propertyType,
          rooms,
          price,
          district,
        }).toString(),
      ),
    [propertyType, rooms, price, district],
  );

  const renderRoot = (extraClass = "") =>
    forwardRef((props, ref) => {
      const { ownerState, className, ...rest } = props;
      return (
        <div
          {...rest}
          ref={ref}
          className={`option-selector-container fullwidth-select ${extraClass} ${className || ""}`}
        >
          {props.children}
        </div>
      );
    });

  const listboxStyle = {
    listStyle: "none",
    maxHeight: "50vh",
    overflow: "auto",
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
  };

  return (
    <div className="flex-container-with-options1">
      {/* Тип недвижимости */}
      <div className="hierarchical-selector">
        <Select
          value={propertyType}
          onChange={(e, newValue) => setPropertyType(newValue)}
          slotProps={{ listbox: { style: listboxStyle } }}
          slots={{ root: renderRoot() }}
          renderValue={() => (
            <>
              <p className="custom-select-dropdown">{propertyType || "Тип"}</p>
              <div className="flex-option-selector">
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
          <Option value="">Любой</Option>
          <Option value="Квартира">Квартира</Option>
          <Option value="Студия">Студия</Option>
          <Option value="Апартаменты">Апартаменты</Option>
          <Option value="Дом">Дом</Option>
          <Option value="Комната">Комната</Option>
        </Select>
      </div>

      {/* Комнаты */}
      <div className="hierarchical-selector">
        <Select
          value={rooms}
          onChange={(e, newValue) => setRooms(newValue)}
          slotProps={{ listbox: { style: listboxStyle } }}
          slots={{ root: renderRoot() }}
          renderValue={() => (
            <>
              <p className="select-dropdown-style">{rooms || "Комнат"}</p>
              <div className="vertical-flex-column-with-padding">
                <div className="flex-container-with-options">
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
              </div>
            </>
          )}
        >
          <Option value="">Любой</Option>
          <Option value="1">1</Option>
          <Option value="2">2</Option>
          <Option value="3">3</Option>
          <Option value="4+">4+</Option>
        </Select>
      </div>

      {/* Цена */}
      <div className="hierarchical-selector">
        <Select
          value={price}
          onChange={(e, newValue) => setPrice(newValue)}
          slotProps={{ listbox: { style: listboxStyle } }}
          slots={{ root: renderRoot() }}
          renderValue={() => (
            <>
              <p className="custom-select-dropdown">
                {price ? "до " + price + " ₽" : "Цена"}
              </p>
              <div className="flex-option-selector">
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
          <Option value="">Любой</Option>
          {[3000, 5000, 10000, 30000, 60000, 100000].map((v) => (
            <Option key={v} value={String(v)}>
              до {v} ₽
            </Option>
          ))}
        </Select>
      </div>

      {/* Район */}
      <div className="hierarchical-selector">
        <Select
          value={district}
          onChange={(e, newValue) => setDistrict(newValue)}
          slotProps={{ listbox: { style: listboxStyle } }}
          slots={{ root: renderRoot() }}
          renderValue={() => (
            <>
              <p className="custom-select-dropdown">{district || "Район"}</p>
              <div className="flex-option-selector">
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
          <Option value="">Любой</Option>
          {districts.map((v) => (
            <Option key={v} value={v}>
              {v}
            </Option>
          ))}
        </Select>
      </div>
    </div>
  );
}

export default PropertySelectorWidget;
