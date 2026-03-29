"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Center, Float, useTexture, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const Image3DCard = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Load the beautiful generated AI logo as a precise WebGL texture
  const texture = useTexture("/pkj-ai-logo.png");
  // Adjust color space natively for vibrant lighting
  texture.colorSpace = THREE.SRGBColorSpace;

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Gentle continuous rotation to showcase the 3D depth of the plaque
      meshRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <Center>
        <group ref={meshRef}>
          {/* A luxurious sleek 3D rounded metallic plaque background */}
          <RoundedBox 
            args={[3.7, 3.7, 0.1]} // slightly larger than the image for a premium border
            radius={0.05} 
            smoothness={4} 
            creaseAngle={0.4}
          >
            <meshStandardMaterial color="#0a0f1a" metalness={0.9} roughness={0.1} /> 
          </RoundedBox>

          {/* Front Face: The Hyper-Realistic AI Logo Texture Placed precisely on the surface */}
          <mesh position={[0, 0, 0.051]}>
            <planeGeometry args={[3.5, 3.5]} />
            <meshStandardMaterial 
              map={texture} 
              color="#ffffff"
              metalness={0.2} 
              roughness={0.2} 
              transparent={true}
            />
          </mesh>

          {/* Back Face: Identical mapped texture facing outwards on the rear */}
          <mesh position={[0, 0, -0.051]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[3.5, 3.5]} />
            <meshStandardMaterial 
              map={texture} 
              color="#ffffff"
              metalness={0.2} 
              roughness={0.2} 
              transparent={true}
            />
          </mesh>
        </group>
      </Center>
    </Float>
  );
};

export default Image3DCard;
