import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function Shape() {
  const group = useRef();

  useFrame((state, delta) => {
    const { x, y } = state.pointer;
    group.current.rotation.y += delta * 0.25;
    group.current.rotation.x += (y * 0.5 - group.current.rotation.x) * 0.05;
    group.current.position.x += (x * 0.4 - group.current.position.x) * 0.05;
  });

  return (
    <group ref={group}>
      {/* structure filaire en encre */}
      <mesh>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#111111" wireframe />
      </mesh>
      {/* noyau plein en vert sapin */}
      <mesh>
        <icosahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial color="#0F5B3A" roughness={0.35} flatShading />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 3, 5]} intensity={1.6} />
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
        <Shape />
      </Float>
    </Canvas>
  );
}