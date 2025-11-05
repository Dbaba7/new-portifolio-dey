import React from 'react';
import styled from 'styled-components';

const HeaderWrapper = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 50px;
  background-color: var(--navy);
  color: var(--green);

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 20px;

  a {
    color: var(--lightest-slate);
    text-decoration: none;
    transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

    &:hover {
      color: var(--green);
    }
  }
`;

const Header = () => {
  return (
    <HeaderWrapper>
      <h1>Daniel Oyewo</h1>
      <Nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </Nav>
    </HeaderWrapper>
  );
};

export default Header;
