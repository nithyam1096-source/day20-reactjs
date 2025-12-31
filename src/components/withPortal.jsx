import PortalRoot from "./PortalRoot";

const withPortal = Component => props =>
  (
    <PortalRoot>
      <Component {...props} />
    </PortalRoot>
  );

export default withPortal;