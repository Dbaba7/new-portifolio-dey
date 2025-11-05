import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import ThreeScene from './ThreeScene';

const HeroWrapper = styled.section`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--navy);
  color: var(--lightest-slate);
  text-align: center;
`;

const HeroContent = styled(motion.div)`
  position: absolute;
  z-index: 1;

  h1 {
    color: var(--green);
  }
`;

const Hero = () => {
  return (
    <HeroWrapper>
      <HeroContent
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h2>Hey there, I'm</h2>
        <h1>Daniel Oyewo.</h1>
        <h2>I turn caffeine into code.</h2>
        <p>A 16-year-old developer from Nigeria, on a mission to build amazing things for the web. I'm passionate about creating beautiful and functional user experiences, and I'm always eager to learn new things. Let's build something great together!</p>
      </HeroContent>
      <ThreeScene />
    </HeroWrapper>
  );
};

export default Hero;
