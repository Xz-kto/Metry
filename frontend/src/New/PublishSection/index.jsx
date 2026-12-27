import {publish} from "../../site"
import { Button, Input } from "@mui/base";
import "./style.css";

function PublishSection({kind,period}) {
  return (
    <div className="real-estate-type-selector-2">
      <div className="fullwidth-container2-2">
        <p className="announcement-title-text-style-2">Цена</p>
        <div className="fullwidth-container1-2">
          {/* Input Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
          <Input slotProps={{ root: { className: "input-container-2" }, input: { className: "transparent-input-style-2", placeholder: "Арендная плата", type: "text" } }} />
        </div>
      </div>

      {/* Button Component starts here. We've generated code using MUI Base. See other options in "Component library" dropdown in Settings */}
      <Button onClick={()=>publish(kind,period)} className="publish-button-2">Опубликовать</Button>
    </div>
  );
}

export default PublishSection;
