"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const AILogo3D = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useTexture("/pkj-ai-logo.png");

  // Custom shader material to discard black pixels dynamically with anti-aliased smoothstep
  const shaderMaterial = new THREE.ShaderMaterial({
    uniforms: {
      map: { value: texture },
      threshold: { value: 0.15 } // Increased threshold to catch compression noise
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D map;
      uniform float threshold;
      varying vec2 vUv;

      void main() {
        // If viewing the backface, flip the X coordinate so the text isn't mirrored!
        vec2 finalUv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);
        
        vec4 texColor = texture2D(map, finalUv);
        
        // Calculate luminosity
        float luminance = dot(texColor.rgb, vec3(0.299, 0.587, 0.114));
        
        // Create an organic feathering mask to remove JPG noise artifacts
        float alpha = smoothstep(threshold, threshold + 0.08, luminance);
        
        // Discard pure black background entirely to save fragment cycles
        if(alpha < 0.05) {
          discard;
        }
        
        // Apply smooth transition alpha, dropping the artificial noise
        gl_FragColor = vec4(texColor.rgb, alpha);
      }
    `,
    transparent: true,
    side: THREE.DoubleSide
  });

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[4, 4]} />
      <primitive object={shaderMaterial} attach="material" />
    </mesh>
  );
};

export default AILogo3D;
