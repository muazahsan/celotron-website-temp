"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import * as THREE from "three";

function Gantry() {
  const metalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        metalness: 0.9,
        roughness: 0.2,
      }),
    []
  );

  return (
    <group>
      {/* Vertical columns */}
      {[
        [-4.5, 4, -4.5],
        [4.5, 4, -4.5],
        [-4.5, 4, 4.5],
        [4.5, 4, 4.5],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} material={metalMat}>
          <cylinderGeometry args={[0.1, 0.1, 8, 16]} />
        </mesh>
      ))}
      {/* Horizontal bars */}
      {[
        { pos: [0, 7.5, -4.5] as [number, number, number], rot: [0, 0, Math.PI / 2] as [number, number, number] },
        { pos: [0, 7.5, 4.5] as [number, number, number], rot: [0, 0, Math.PI / 2] as [number, number, number] },
      ].map((bar, i) => (
        <mesh key={`bar-${i}`} position={bar.pos} rotation={bar.rot} material={metalMat}>
          <cylinderGeometry args={[0.08, 0.08, 9, 16]} />
        </mesh>
      ))}
    </group>
  );
}

function SupportBath() {
  return (
    <group position={[0, 2, 0]}>
      <mesh>
        <boxGeometry args={[5, 4, 5]} />
        <meshPhysicalMaterial
          color={0x0969da}
          transparent
          opacity={0.1}
          roughness={0.1}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(5, 4, 5)]} />
        <lineBasicMaterial color={0x0969da} opacity={0.3} transparent />
      </lineSegments>
    </group>
  );
}

function Printhead() {
  const groupRef = useRef<THREE.Group>(null);
  const pathRef = useRef<THREE.Vector3[]>([]);
  const lineGroupRef = useRef<THREE.Group>(null);
  const lineObjRef = useRef<THREE.Line | null>(null);
  const angleRef = useRef(0);
  const heightRef = useRef(1);
  const dirRef = useRef(1);

  // Create line imperatively
  useEffect(() => {
    if (!lineGroupRef.current) return;
    const geometry = new THREE.BufferGeometry();
    const material = new THREE.LineBasicMaterial({ color: 0x0969da, transparent: true, opacity: 0.7 });
    const line = new THREE.Line(geometry, material);
    lineGroupRef.current.add(line);
    lineObjRef.current = line;
    return () => {
      lineGroupRef.current?.remove(line);
      geometry.dispose();
      material.dispose();
    };
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    angleRef.current += delta * 1.2;
    const x = Math.cos(angleRef.current) * 1.5;
    const z = Math.sin(angleRef.current) * 1.5;

    heightRef.current += delta * 0.15 * dirRef.current;
    if (heightRef.current > 3) dirRef.current = -1;
    if (heightRef.current < 0.6) dirRef.current = 1;

    groupRef.current.position.set(x, heightRef.current, z);

    // Update path
    pathRef.current.push(new THREE.Vector3(x, heightRef.current + 1.3, z));
    if (pathRef.current.length > 400) pathRef.current.shift();

    if (lineObjRef.current) {
      const positions = new Float32Array(pathRef.current.length * 3);
      pathRef.current.forEach((pt, i) => {
        positions[i * 3] = pt.x;
        positions[i * 3 + 1] = pt.y;
        positions[i * 3 + 2] = pt.z;
      });
      lineObjRef.current.geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );
      lineObjRef.current.geometry.setDrawRange(0, pathRef.current.length);
      lineObjRef.current.geometry.computeBoundingSphere();
    }
  });

  return (
    <>
      <group ref={groupRef}>
        {/* Slider block */}
        <mesh position={[0, 4.5, 0]}>
          <boxGeometry args={[1.2, 0.8, 1.2]} />
          <meshStandardMaterial color={0x475569} metalness={0.8} roughness={0.3} />
        </mesh>
        {/* Syringe */}
        <mesh position={[0, 3.5, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 2, 16]} />
          <meshPhysicalMaterial color={0xffffff} transparent opacity={0.3} roughness={0.1} />
        </mesh>
        {/* Bioink fluid */}
        <mesh position={[0, 3.3, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 1.6, 16]} />
          <meshStandardMaterial color={0x38bdf8} roughness={0.3} />
        </mesh>
        {/* Needle */}
        <mesh position={[0, 2.0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 1.0, 8]} />
          <meshStandardMaterial color={0x94a3b8} metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Tip */}
        <mesh position={[0, 1.4, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.06, 0.2, 8]} />
          <meshStandardMaterial color={0x94a3b8} metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Collar */}
        <mesh position={[0, 4.4, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 0.3, 16]} />
          <meshStandardMaterial color={0x94a3b8} metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
      {/* Extrusion path - rendered imperatively */}
      <group ref={lineGroupRef} />
    </>
  );
}

function BuildPlate() {
  return (
    <group>
      <gridHelper args={[10, 20, 0x94a3b8, 0xe2e8f0]} position={[0, 0, 0]} />
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[8, 0.2, 8]} />
        <meshStandardMaterial color={0xe2e8f0} roughness={0.4} metalness={0.1} />
      </mesh>
    </group>
  );
}

function Scene() {
  const sceneRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (sceneRef.current) {
      sceneRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={sceneRef}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[10, 15, 10]} intensity={0.8} castShadow />
      <pointLight position={[0, 5, 0]} color={0x0969da} intensity={0.5} distance={30} />
      <BuildPlate />
      <Gantry />
      <SupportBath />
      <Float speed={0.5} rotationIntensity={0} floatIntensity={0.3}>
        <Printhead />
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="w-full h-full min-h-[380px]">
      <Canvas
        camera={{ position: [12, 10, 12], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <Scene />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}
