import PortalRoot from "./PortalRoot";

export default function EventBubblingPortal({ onParentClick }) {
  return (
    <div onClick={onParentClick}>
      <PortalRoot>
        <button onClick={() => alert("Portal Clicked")}>
          Click Portal Button
        </button>
      </PortalRoot>
    </div>
  );
}