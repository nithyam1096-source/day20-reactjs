import PortalRoot from "./PortalRoot";

export default function ModalPortal({ onClose }) {
  return (
    <PortalRoot>
      <div className="backdrop" onClick={onClose}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <h3>Portal Modal</h3>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </PortalRoot>
  );
}