import { useParams, useList } from "../../site";
import { Link } from "react-router-dom";
import DynamicPropertyDisplay from "../DynamicPropertyDisplay";

import "./style.css";

function DynamicPropertyRenderer() {
  const list = useList(),
    p = useParams();
  const page = Math.max(
    1,
    Math.min(parseInt(p.get("page")) || 1, Math.ceil(list.length / 5)),
  );
  const link = (n) => {
    const next = new URLSearchParams(p);
    next.set("page", n);
    return "/Filter?" + next;
  };
  const propertyDataList = list.slice(5 * (page - 1), 5 * page);

  return (
    <div className="apartment-listing-container-6">
      {propertyDataList.length > 0 ? (
        <>
          {propertyDataList.map((home) => (
            <Link
              to={"/Object?id=" + home.code}
              key={home.code}
              className="property-link-wrapper-6"
            >
              <DynamicPropertyDisplay home={home} />
            </Link>
          ))}

          {/* Навигация отображается только если есть данные */}
          <div className="navigation-controls-container-6">
            <Link
              style={{ visibility: page > 1 ? "visible" : "hidden" }}
              to={link(page - 1)}
              className="back-button-label-6"
            >
              &lt; Назад
            </Link>
            <span>
              {page} / {Math.ceil(list.length / 5)}
            </span>
            <Link
              style={{
                visibility: page * 5 < list.length ? "visible" : "hidden",
              }}
              to={link(page + 1)}
              className="next-button-text-style-6"
            >
              Дальше &gt;
            </Link>
          </div>
        </>
      ) : (
        <p className="no-listings-message-6">
          По вашему запросу объявления не найдены
        </p>
      )}
    </div>
  );
}

export default DynamicPropertyRenderer;
