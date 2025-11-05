import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Box } from '@react-three/drei';

function SpinningCube() {
  const mesh = useRef();
  const { viewport } = useThree();

  useFrame(({ mouse }) => {
    const x = (mouse.x * viewport.width) / 2;
    const y = (mouse.y * viewport.height) / 2;
    mesh.current.rotation.x = y * 0.1;
    mesh.current.rotation.y = x * 0.1;
  });

  return (
    <Box ref={mesh} args={[2, 2, 2]}>
      <meshStandardMaterial color={'#64ffda'} />
    </Box>
  );
}

const ThreeScene = () => {
  return (
    <Canvas>
      <ambientLight />
      <pointLight position={[10, 10, 10]} />
      <SpinningCube />
    </Canvas>
  );
};

export default ThreeScene;
