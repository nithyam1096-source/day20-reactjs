import PortalRoot from "./PortalRoot";

export default function ModalPopup({ onClose }) {
  return (
    <PortalRoot>
      <div className="overlay" onClick={onClose}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <h3>Modal Popup</h3>
          <p>This is a modal using React Portal</p>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </PortalRoot>
  );
}