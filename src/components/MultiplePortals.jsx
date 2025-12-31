import PortalRoot from "./PortalRoot";

export default function MultiplePortals() {
  return (
    <>
      <PortalRoot>
        <div className="portal-box">Portal One</div>
      </PortalRoot>
      <PortalRoot>
        <div className="portal-box">Portal Two</div>
      </PortalRoot>
    </>
  );
}