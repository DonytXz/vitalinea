import { useState } from "react";
import { Logo, HeaderContainer,   SocialIconsContend, } from "./Header.elements";
import { Menu, MobileMenu, DropDown } from "./header/";
import imgLogo from "assets/img/logo.jpg";
import {
  SocialIconsContainer,
  SocialIcon,
} from "./header/Menu.components";
import { socialIcons } from "data/socialIcons";

const Header = () => {
  const [openMobile, setOpenMobile] = useState(false);
  return (
    <>
      <HeaderContainer>
        <Logo src={imgLogo} alt="Vitalínea" />
        <Menu />
        <MobileMenu openMobile={openMobile} setOpenMobile={setOpenMobile} />
      </HeaderContainer>
      {openMobile && (
        <>
          <DropDown />
          <SocialIconsContainer>
            <SocialIconsContend>
              {socialIcons.map((item) => {
                return <SocialIcon key={item.name} src={item.url} alt={item.name} />;
              })}
            </SocialIconsContend>
          </SocialIconsContainer>
        </>
      )}
    </>
  );
};

export default Header;
