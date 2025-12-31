import { useState } from "react";
import PortalRoot from "./PortalRoot";

export default function Tooltip() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <span
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        className="tooltip-text"
      >
        Hover me
      </span>

      {show && (
        <PortalRoot>
          <div className="tooltip">This is a tooltip</div>
        </PortalRoot>
      )}
    </div>
  );
}