import {pic,rate,useParams,useList} from "../../site"
import { Link } from "react-router-dom";
import DynamicPropertyDisplay from "../DynamicPropertyDisplay";
import { bodu } from "../../theme";
import "./style.css";

function DynamicPropertyRenderer() {
  const unifiedStyleConfig = {
    alignItemsFlexConfig: bodu.others.ALIGN_ITEMS_67E35907,
    flexShrinkValueWithAlignItems1: bodu.others.FLEX_GROW_30,
    flexShrinkAlignmentContainer1: bodu.others.FLEX_SHRINK_31,
    containerAlignmentStyle1: bodu.others.ALIGN_SELF_8FD4E705,
    textAlignmentStyle3: bodu.others.TEXT_ALIGN_32A007,
    calculateLineHeightBasedOnTheme3: bodu.others.LINE_HEIGHT_179ACE,
    dynamicWidthStyle3: bodu.others.WIDTH_74B400A8,
    boxSizingValue3: bodu.others.BOX_SIZING_6CB470AA,
  };

  const generateRenderConditionBasedOnIndex = (index) => {
    return { renderSvgComponentBasedOnCondition1: true };
  };

  const list=useList(), p=useParams()
 const page=Math.max(1,Math.min(parseInt(p.get("page"))||1,Math.ceil(list.length/5)))
 const link=n=>{const next=new URLSearchParams(p);next.set("page",n);return "/Filter?"+next}
 const propertyDataList=list.slice(5*(page-1),5*page).map(h=>({id:h.code,imgContent1:pic(h), apartmentDescription1:h.title,rentalRateInfo1:rate(h),propertyDescriptionBloc1:h.description}))

  return (
    <div className="apartment-listing-container-6">
      {propertyDataList.length > 0 ? (
        <>
          {propertyDataList.map((data, index) => (
            <Link to={"/Object?id="+data.id} key={index} className="property-link-wrapper-6">
              <DynamicPropertyDisplay
                {...generateRenderConditionBasedOnIndex(index)}
                {...data}
                {...unifiedStyleConfig}
              />
            </Link>
          ))}

          {/* Навигация отображается только если есть данные */}
          <div className="navigation-controls-container-6">
            <Link style={{visibility:page>1?'visible':'hidden'}} to={link(page-1)} className="back-button-label-6">&lt; Назад</Link>
<span>{page} / {Math.ceil(list.length/5)}</span>
<Link style={{visibility:page*5<list.length?'visible':'hidden'}} to={link(page+1)} className="next-button-text-style-6">Дальше &gt;</Link>
          </div>
        </>
      ) : (
        <p className="no-listings-message-6">По вашему запросу объявления не найдены</p>
      )}
    </div>
  );
}

export default DynamicPropertyRenderer;
