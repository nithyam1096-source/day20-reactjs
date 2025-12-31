import PortalRoot from "./PortalRoot";

export default function ImageLightbox({ image, onClose }) {
  return (
    <PortalRoot>
      <div className="overlay" onClick={onClose}>
        <img
          src={image}
          className="lightbox-img"
          onClick={e => e.stopPropagation()}
        />
      </div>
    </PortalRoot>
  );
}