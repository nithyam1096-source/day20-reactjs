import PortalRoot from "./PortalRoot";

export default function NestedPortal() {
  return (
    <PortalRoot>
      <div className="portal-box">
        Parent Portal
        <PortalRoot>
          <div className="nested-box">Nested Portal</div>
        </PortalRoot>
      </div>
    </PortalRoot>
  );
}