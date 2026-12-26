import { useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';

const nodes: [number, number, number][] = [[-4.5, -1.8, 0], [-1.5, -0.6, -1], [1.5, 0.6, 0], [4.5, 1.8, -1]];
const curve = new THREE.CatmullRomCurve3(nodes.map((n) => new THREE.Vector3(...n)));
const path = curve.getPoints(80);

function Scene({ progress }: { progress: MutableRefObject<number> }) {
  const marker = useRef<THREE.Mesh>(null), world = useRef<THREE.Group>(null), rings = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ size }, dt) => {
    const p = progress.current;
    curve.getPoint(p, marker.current!.position);
    const narrow = size.width < 640;
    world.current!.scale.setScalar(narrow ? 0.62 : 1);
    world.current!.position.x = THREE.MathUtils.damp(world.current!.position.x, narrow ? -marker.current!.position.x * 0.5 : -marker.current!.position.x * 0.12, 4, dt);
    const active = Math.round(p * 3);
    rings.current.forEach((r, i) => {
      if (!r) return;
      r.rotation.y += dt * (i === active ? 0.9 : 0.15);
      r.scale.setScalar(THREE.MathUtils.damp(r.scale.x, i === active ? 1.4 : 0.85, 5, dt));
    });
  });
  return (
    <group ref={world}>
      <Line points={path} color="#E8E2D6" lineWidth={1} transparent opacity={0.5} />
      {nodes.map((n, i) => (
        <group key={i} position={n}>
          <Float speed={1.6} floatIntensity={0.4} rotationIntensity={0.2}>
            <group ref={(el) => { rings.current[i] = el; }}>
              {Array.from({ length: i + 1 }, (_, k) => (
                <mesh key={k} rotation={[k * 0.7, k * 0.9, 0]}>
                  <torusGeometry args={[0.55 + k * 0.12, 0.012, 8, 64]} />
                  <meshBasicMaterial color={k % 2 ? '#B9745F' : '#E8E2D6'} />
                </mesh>
              ))}
              <mesh><icosahedronGeometry args={[0.22, 0]} /><meshStandardMaterial color="#B9745F" flatShading /></mesh>
            </group>
          </Float>
        </group>
      ))}
      <mesh ref={marker}><sphereGeometry args={[0.11, 16, 16]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
    </group>
  );
}

export default function Journey3D({ progress, active }: { progress: MutableRefObject<number>; active: boolean }) {
  return (
    <Canvas aria-hidden frameloop={active ? 'always' : 'never'} dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 45 }}>
      <ambientLight intensity={1} />
      <directionalLight position={[2, 4, 5]} intensity={2} />
      <Scene progress={progress} />
    </Canvas>
  );
}
