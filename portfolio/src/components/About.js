import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const AboutWrapper = styled(motion.section)`
  padding: 100px 20px;
  background-color: var(--navy);
  color: var(--slate);
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 50px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const AboutContent = styled.div`
  h2 {
    color: var(--lightest-slate);
  }
`;

const About = () => {
  return (
    <AboutWrapper
      id="about"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <AboutContent>
        <h2>About Me</h2>
        <p>I'm Daniel, a 16-year-old developer from Nigeria with a serious passion for turning complex problems into elegant digital solutions. I started my coding journey a few years ago, and since then, I've been hooked on the thrill of building things for the web.</p>
        <p>When I'm not coding, you can find me exploring the latest tech trends, contributing to open-source projects, or probably just trying to figure out why my code isn't working. (It's usually a missing semicolon.)</p>
        <p>I'm always open to new opportunities and collaborations. If you have a project in mind or just want to chat, feel free to reach out!</p>
      </AboutContent>
      <div>
        {/* You can add an image or another element here */}
      </div>
    </AboutWrapper>
  );
};

export default About;
