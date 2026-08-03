import styled from "styled-components";

//mobile menu container
export const MobileMenuContainer = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  background: transparent;
  border: 0;
  padding: 0;
  @media screen and (min-width: 768px) {
    display: none;
  }
`;
