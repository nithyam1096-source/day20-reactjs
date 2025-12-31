import { useState } from "react";
import PortalRoot from "./PortalRoot";

export default function TooltipPortal() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <span
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
      >
        Hover me
      </span>

      {show && (
        <PortalRoot>
          <div className="tooltip">Tooltip Content</div>
        </PortalRoot>
      )}
    </div>
  );
}