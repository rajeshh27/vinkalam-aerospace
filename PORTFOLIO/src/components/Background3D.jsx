import React, { useMemo, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, PerspectiveCamera, Sphere, Torus } from "@react-three/drei";
import { useLocation } from "react-router-dom";
import * as THREE from "three";

/** Route presets; contact uses the About wireframe motif in different polyhedra. */
const SCENE_PRESETS = {
  "/": {
    bg: "#edf3ff",
    fog: ["#edf3ff", 5, 14],
    amb: 0.9,
    key: ["#1d4ed8", 1.25],
    fill: ["#f97316", 0.9],
    camZ: 6,
  },
  "/about": {
    bg: "#eef6ff",
    fog: ["#eef6ff", 5, 20],
    amb: 0.88,
    key: ["#2563eb", 1.12],
    fill: ["#64748b", 0.72],
    camZ: 8.85,
  },
  "/services": {
    bg: "#f0f4ff",
    fog: ["#f0f4ff", 7, 22],
    amb: 0.78,
    key: ["#1e3a8a", 1.32],
    fill: ["#f97316", 0.62],
    camZ: 6.85,
  },
  "/contact": {
    bg: "#eef6ff",
    fog: ["#eef6ff", 6, 20],
    amb: 0.88,
    key: ["#2563eb", 1.1],
    fill: ["#f97316", 0.55],
    camZ: 8.9,
  },
};

function wireMat(hex, opacity = 0.44) {
  return (
    <meshBasicMaterial color={hex} transparent wireframe opacity={opacity} depthWrite={false} />
  );
}

function SceneHome() {
  const group = useRef(null);
  const blobs = useMemo(
    () => [
      { pos: [-2.2, 0.6, -2.8], scale: 2.0, color: "#1d4ed8" },
      { pos: [2.1, -0.4, -3.4], scale: 2.35, color: "#1e40af" },
      { pos: [0.4, 1.8, -3.0], scale: 1.45, color: "#2563eb" },
      { pos: [2.5, 1.4, -4.0], scale: 1.2, color: "#f97316" },
    ],
    []
  );

  return (
    <group ref={group}>
      {blobs.map((b, i) => (
        <Float key={i} speed={1.2} rotationIntensity={0.4} floatIntensity={1.2}>
          <Sphere args={[1, 64, 64]} position={b.pos} scale={b.scale}>
            <meshStandardMaterial
              color={b.color}
              roughness={0.35}
              metalness={0.15}
              transparent
              opacity={0.35}
            />
          </Sphere>
        </Float>
      ))}
      {[0, 1, 2].map((i) => (
        <Torus
          key={`ring-${i}`}
          args={[2.7 + i * 0.7, 0.02, 16, 180]}
          rotation={[Math.PI / (2.6 + i * 0.4), 0.2 + i * 0.35, 0.8 + i * 0.25]}
          position={[0.4 * i, 0.2 * (i - 1), -4.4]}
        >
          <meshBasicMaterial color={i === 2 ? "#f97316" : "#1d4ed8"} transparent opacity={0.35} />
        </Torus>
      ))}
    </group>
  );
}

function SceneAbout() {
  const nodes = useMemo(
    () =>
      [
        [-2.45, 0.55, -2.6],
        [1.92, -0.45, -3.3],
        [0.15, 1.82, -3.95],
        [-0.75, -1.1, -4.35],
        [2.55, 1.08, -4.82],
      ].map((pos, i) => ({
        pos,
        scale: 1.12 + ((i % 4) % 3) * 0.28,
      })),
    []
  );

  return (
    <group scale={1.68}>
      {nodes.map((n, i) => (
        <Float key={`ab-${i}`} speed={1.35 + i * 0.07} rotationIntensity={0.48} floatIntensity={0.95}>
          <mesh position={n.pos} scale={n.scale}>
            <icosahedronGeometry args={[1, 1]} />
            {wireMat(i % 2 === 0 ? "#1d4ed8" : "#2563eb", 0.46)}
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function SceneServices() {
  const nodes = useMemo(
    () => [
      [-2.3, 0.6, -2.7, "dodeca", "#1e3a8a", 1.25],
      [2.0, -0.5, -3.2, "icosa", "#2563eb", 1.4],
      [0.2, 1.75, -3.8, "dodeca", "#1e40af", 1.15],
      [-0.8, -1.0, -4.4, "icosa", "#1d4ed8", 1.5],
      [2.6, 1.1, -4.7, "dodeca", "#f97316", 1.0],
      [-1.5, -1.8, -3.5, "icosa", "#60a5fa", 1.2],
    ],
    []
  );

  return (
    <group scale={1.65}>
      {nodes.map(([x, y, z, geo, hex, scl], i) => (
        <Float key={`sv-${i}`} speed={1.25 + i * 0.06} rotationIntensity={0.5} floatIntensity={0.9}>
          <mesh position={[x, y, z]} scale={scl}>
            {geo === "dodeca" ? <dodecahedronGeometry args={[1, 0]} /> : <icosahedronGeometry args={[1, 0]} />}
            {wireMat(hex, 0.45)}
          </mesh>
        </Float>
      ))}
    </group>
  );
}

/** Same wire motif as About, but octahedra / tetrahedra so reads as a sibling design. */
function SceneContactDerived() {
  const nodes = useMemo(
    () => [
      [-2.2, 0.7, -2.9, "octa", "#1e40af", 1.42],
      [1.72, -0.35, -3.4, "tet", "#3b82f6", 1.55],
      [0.1, 1.7, -3.82, "octa", "#2563eb", 1.22],
      [-0.92, -0.92, -4.52, "tet", "#1d4ed8", 1.68],
      [2.32, 0.95, -4.7, "octa", "#f97316", 1.05],
      [-1.4, -1.72, -3.6, "tet", "#60a5fa", 1.28],
    ],
    []
  );

  return (
    <group scale={1.74}>
      {nodes.map(([x, y, z, geo, hex, scl], i) => (
        <Float key={`ct-${i}`} speed={1.22 + i * 0.05} rotationIntensity={0.52} floatIntensity={0.88}>
          <mesh position={[x, y, z]} scale={scl}>
            {geo === "octa" ? <octahedronGeometry args={[1, 0]} /> : <tetrahedronGeometry args={[1, 0]} />}
            {wireMat(hex, 0.43)}
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function RouteScene({ path }) {
  if (path.startsWith("/about")) return <SceneAbout />;
  if (path.startsWith("/services")) return <SceneServices />;
  if (path.startsWith("/contact")) return <SceneContactDerived />;
  return <SceneHome />;
}

function ActiveCamera({ z }) {
  return <PerspectiveCamera makeDefault position={[0, 0, z]} fov={50} far={52} />;
}

export default function Background3D() {
  const { pathname } = useLocation();
  const preset =
    pathname.startsWith("/about")
      ? SCENE_PRESETS["/about"]
      : pathname.startsWith("/services")
        ? SCENE_PRESETS["/services"]
        : pathname.startsWith("/contact")
          ? SCENE_PRESETS["/contact"]
          : SCENE_PRESETS["/"];

  return (
    <div className="bg3d" aria-hidden="true" data-bg-scene={pathname}>
      <Canvas dpr={[1, 1.5]}>
        <ActiveCamera z={preset.camZ} />
        <color attach="background" args={[preset.bg]} />
        <fog attach="fog" args={preset.fog} />
        <ambientLight intensity={preset.amb} />
        <directionalLight position={[3, 5, 2]} intensity={preset.key[1]} color={new THREE.Color(preset.key[0])} />
        <directionalLight position={[-2, 2, 4]} intensity={preset.fill[1]} color={new THREE.Color(preset.fill[0])} />
        <RouteScene path={pathname} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
      </Canvas>
    </div>
  );
}
