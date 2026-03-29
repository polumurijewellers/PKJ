"use client";

import React from "react";
import { Text3D, Center, Float } from "@react-three/drei";

const PKJ3DLogo = () => {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Center scale={[0.8, 0.8, 0.8]}>
        <group>
          {/* Letter P */}
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={2}
            height={0.5}
            curveSegments={12}
            bevelEnabled
            bevelThickness={0.05}
            bevelSize={0.05}
            bevelOffset={0}
            bevelSegments={5}
            position={[-2.0, 0, 0]}
          >
            P
            <meshStandardMaterial 
              color="#D4AF37"
              metalness={0.9}
              roughness={0.1}
            />
          </Text3D>

          {/* Letter K - Shifted left to merge the vertical stems/bowls */}
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={2}
            height={0.5}
            curveSegments={12}
            bevelEnabled
            bevelThickness={0.05}
            bevelSize={0.05}
            bevelOffset={0}
            bevelSegments={5}
            position={[-0.8, 0, 0.05]} // Slight Z offset to add depth to the overlap
          >
            K
            <meshStandardMaterial 
              color="#D4AF37"
              metalness={0.9}
              roughness={0.1}
            />
          </Text3D>

          {/* Letter J - Shifted to interlock with K */}
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={2}
            height={0.5}
            curveSegments={12}
            bevelEnabled
            bevelThickness={0.05}
            bevelSize={0.05}
            bevelOffset={0}
            bevelSegments={5}
            position={[0.5, 0, -0.05]}
          >
            J
            <meshStandardMaterial 
              color="#D4AF37"
              metalness={0.9}
              roughness={0.1}
            />
          </Text3D>

          {/* 3D Glass Diamond resting precisely on top of the J */}
          <group position={[1.4, 2.2, 0.2]} rotation={[0.2, 0, 0.1]}>
            {/* Diamond Crown (Top Half) */}
            <mesh position={[0, 0.1, 0]}>
              <cylinderGeometry args={[0.3, 0.6, 0.2, 8]} />
              <meshPhysicalMaterial 
                color="#ffffff" 
                transmission={0.95} 
                opacity={1} 
                metalness={0.1} 
                roughness={0} 
                ior={2.4} 
                thickness={0.5} 
              />
            </mesh>
            {/* Diamond Pavilion (Bottom Half) */}
            <mesh position={[0, -0.3, 0]}>
              <cylinderGeometry args={[0.6, 0, 0.6, 8]} />
              <meshPhysicalMaterial 
                color="#ffffff" 
                transmission={0.95} 
                opacity={1} 
                metalness={0.1} 
                roughness={0} 
                ior={2.4} 
                thickness={0.5} 
              />
            </mesh>
          </group>
        </group>
      </Center>
    </Float>
  );
};

export default PKJ3DLogo;
