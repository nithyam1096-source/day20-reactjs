import PortalRoot from "./PortalRoot";

export default function FormPortal() {
  const submitHandler = e => {
    e.preventDefault();
    alert("Form Submitted!");
  };

  return (
    <PortalRoot>
      <form onSubmit={submitHandler} className="modal">
        <input placeholder="Name" />
        <button type="submit">Submit</button>
      </form>
    </PortalRoot>
  );
}