import PortalRoot from "./PortalRoot";

export default function ConfirmationDialog({ onConfirm, onCancel }) {
  return (
    <PortalRoot>
      <div className="overlay">
        <div className="modal">
          <h3>Confirm Action</h3>
          <p>Are you sure you want to proceed?</p>
          <button onClick={onConfirm}>Yes</button>
          <button onClick={onCancel}>No</button>
        </div>
      </div>
    </PortalRoot>
  );
}