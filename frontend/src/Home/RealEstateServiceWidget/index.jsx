import {City} from "../../site"
import { Link } from "react-router-dom";
import { Button } from "@mui/base";
import PropertySelectorWidget from "../PropertySelectorWidget";
import "./style.css";

import {useState} from "react"
function RealEstateServiceWidget() {
 const [query,setQuery]=useState("")
  return (
    <div className="realty-service-section">
      <div className="property-search-widget">
        <div className="fullwidth-container">
          <p className="hero-text-block">
            Метры - это сервис <br />
            для аренды и сдачи недвижимости
          </p>
          {/* Button Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Link to="/O_nas">
            <Button className="call-to-action-btn">Подробнее &gt;</Button>
          </Link>
        </div>
        <div className="flex-row-search-bar">
          <PropertySelectorWidget key={City()} setQuery={setQuery}/>
          {/* Button Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Link to={"/Filter?"+query}>
            <Button className="search-button-style">Найти</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RealEstateServiceWidget;
