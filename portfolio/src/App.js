import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import styled from 'styled-components';
import GlobalStyle from './GlobalStyle';

const AppWrapper = styled.div`
  background-color: #0a192f;
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <AppWrapper>
        <Header />
        <Hero />
        <About />
        <Projects />
        <Contact />
      </AppWrapper>
    </>
  );
}

export default App;
