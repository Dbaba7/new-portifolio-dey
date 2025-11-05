import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ContactWrapper = styled(motion.section)`
  padding: 100px 20px;
  background-color: var(--navy);
  color: var(--lightest-slate);
  text-align: center;

  a {
    color: var(--green);
    background-color: transparent;
    border: 1px solid var(--green);
    border-radius: 4px;
    padding: 1.25rem 1.75rem;
    font-size: 20px;
    line-height: 1;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

    &:hover {
      background-color: var(--green-tint);
    }
  }
`;

const Contact = () => {
  return (
    <ContactWrapper
      id="contact"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2>Let's Connect!</h2>
      <p>Got a project in mind, or just want to say hi? My inbox is always open. I'll do my best to get back to you as soon as possible!</p>
      <a href="mailto:danieloyewo@example.com">Say Hello</a>
    </ContactWrapper>
  );
};

export default Contact;
