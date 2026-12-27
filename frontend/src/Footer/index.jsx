import { Link } from "react-router-dom";
import SvgIcon1 from "./icons/SvgIcon1";
import SvgIcon2 from "./icons/SvgIcon2";
import SvgIcon3 from "./icons/SvgIcon3";
import SvgIcon4 from "./icons/SvgIcon4";
import "./style.css";

function MetroCorp() {
  return (
    <div className="main-content-container1">
      <div className="main-content-container2">
        <div className="info-panel">
          <Link to="/">
            <p className="header-title">Метры</p>
          </Link>
          <div className="flex-container-start-aligned">
            <Link to="/O_nas">
              <p className="brand-text" style={{ cursor: "pointer" }}>
                О нас
              </p>
            </Link>
            <Link to="/New">
              <p className="about-us-announcement">Разместить объявление</p>
            </Link>
          </div>
        </div>
        <div className="footer-section">
          <div className="company-info-container">
            <p className="footer-text-legal">© 2025, ООО «Метры»</p>
            <p className="footer-text-legal">
              <Link style={{ color: "inherit" }} to="/Credits">
                Авторы фотографий
              </Link>
            </p>
          </div>
          <div className="horizontal-icon-container">
            <SvgIcon1 className="svg-container2" />
            <SvgIcon2 className="svg-container2" />
            <SvgIcon3 className="svg-container2" />
            <SvgIcon4 className="svg-container2" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MetroCorp;
