import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ProjectsWrapper = styled(motion.section)`
  padding: 100px 20px;
  background-color: var(--navy);
  color: var(--lightest-slate);
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
`;

const Project = styled.div`
  background-color: var(--light-navy);
  padding: 20px;
  border-radius: 4px;
  box-shadow: 0 10px 30px -15px var(--navy-shadow);
  transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

  &:hover {
    transform: translateY(-5px);
  }
`;

const Projects = () => {
  return (
    <ProjectsWrapper
      id="projects"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2>My Projects</h2>
      <ProjectsGrid>
        <Project>
          <h3>Project 1</h3>
          <p>A brief description of the project.</p>
        </Project>
        <Project>
          <h3>Project 2</h3>
          <p>A brief description of the project.</p>
        </Project>
        <Project>
          <h3>Project 3</h3>
          <p>A brief description of the project.</p>
        </Project>
      </ProjectsGrid>
    </ProjectsWrapper>
  );
};

export default Projects;
