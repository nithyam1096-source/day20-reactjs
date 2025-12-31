import { useRef, useEffect } from "react";
import PortalRoot from "./PortalRoot";

export default function RefPortal() {
  const divRef = useRef();

  useEffect(() => {
    divRef.current.style.color = "red";
  }, []);

  return (
    <PortalRoot>
      <div ref={divRef}>Ref Portal</div>
    </PortalRoot>
  );
}