import { createPortal } from "react-dom";

const portalRoot = document.getElementById("portal-root");

export default function PortalRoot({ children }) {
  return createPortal(children, portalRoot);
}