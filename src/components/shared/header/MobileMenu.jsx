import { MobileMenuContainer } from "./MobileMenu.components";

const MobileMenu = (props) => {
  const { openMobile, setOpenMobile } = props;

  const handleOpen = () => {
    setOpenMobile(!openMobile);
  };

  return (
    <>
      <MobileMenuContainer
        aria-label="Abrir menú"
        onClick={handleOpen}
        type="button"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="icon icon-tabler icon-tabler-menu-2"
          width="30"
          height="30"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="#000000"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      </MobileMenuContainer>
    </>
  );
};

export default MobileMenu;
