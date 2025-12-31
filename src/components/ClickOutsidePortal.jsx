import { useRef } from "react";
import PortalRoot from "./PortalRoot";

export default function ClickOutsidePortal({ onClose }) {
  const ref = useRef();

  const handleClick = e => {
    if (ref.current && !ref.current.contains(e.target)) {
      onClose();
    }
  };

  return (
    <PortalRoot>
      <div className="backdrop" onClick={handleClick}>
        <div ref={ref} className="modal">
          Click outside to close
        </div>
      </div>
    </PortalRoot>
  );
}
