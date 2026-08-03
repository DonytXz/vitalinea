import { socialIcons } from "data/socialIcons";
import { menu } from "data/menu";
import {
  MenuContainer,
  ListItem,
  UnorderList,
  SocialIconsContainer,
  SocialIcon,
} from "./Menu.components";

const MenuItem = (props) => {
  const { item } = props;
  return (
    <>
      <ListItem>{item.name}</ListItem>
    </>
  );
};

const Menu = () => {
  return (
    <>
      <MenuContainer>
        <UnorderList>
          {menu.map((item) => {
            return <MenuItem key={item.name} item={item} />;
          })}
        </UnorderList>
        <SocialIconsContainer>
          {socialIcons.map((item) => {
            return <SocialIcon key={item.name} src={item.url} alt={item.name} />;
          })}
        </SocialIconsContainer>
      </MenuContainer>
    </>
  );
};

export default Menu;
