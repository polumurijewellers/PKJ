"use client";

import React from "react";
import { Text3D, Center, Float } from "@react-three/drei";

export default function Text3DModel({ text }: { text: string }) {
  // Split text by spaces to stack words if it's too long, otherwise just render it.
  // For PKJ, it's short so we can render it straight.
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Center scale={[0.8, 0.8, 0.8]}>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={1.5}
          height={0.4}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.05}
          bevelSize={0.05}
          bevelOffset={0}
          bevelSegments={5}
        >
          {text}
          <meshStandardMaterial 
            color="#D4AF37"
            metalness={0.8}
            roughness={0.2}
          />
        </Text3D>
      </Center>
    </Float>
  );
}
