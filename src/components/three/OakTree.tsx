import { useLayoutEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

type Seg = { a: THREE.Vector3; b: THREE.Vector3; r0: number; r1: number };

function rng(seed: number) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

/** Procedural oak: roots (values), trunk (foundations), branches (knowledge), leaves (curiosity). */
function grow(depthMax: number, leavesPerTip: number) {
  const rand = rng(11), wood: Seg[] = [], leaves: THREE.Matrix4[] = [], tones: number[] = [];
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const dummy = new THREE.Object3D();
  const leafAt = (p: THREE.Vector3, spread: number) => {
    dummy.position.set(p.x + (rand() - 0.5) * spread, p.y + (rand() - 0.5) * spread, p.z + (rand() - 0.5) * spread);
    dummy.rotation.set((rand() - 0.5) * 1.4, (rand() - 0.5) * 1.8, rand() * Math.PI * 2);
    dummy.scale.setScalar(0.11 + rand() * 0.11);
    dummy.updateMatrix(); leaves.push(dummy.matrix.clone()); tones.push(rand());
  };
  const branch = (a: THREE.Vector3, dir: THREE.Vector3, len: number, r: number, d: number) => {
    const b = a.clone().addScaledVector(dir, len);
    wood.push({ a, b, r0: r, r1: r * 0.68 });
    if (d >= depthMax - 1) for (let i = 0; i < leavesPerTip; i++) leafAt(b, 0.75);
    if (d >= depthMax) return;
    const n = d < 2 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + rand() * 2;
      const nd = dir.clone().add(v(Math.cos(ang) * 0.85, 0.15 + rand() * 0.25, Math.sin(ang) * 0.55)).normalize();
      branch(b, nd, len * (0.74 + rand() * 0.12), r * 0.68, d + 1);
    }
  };
  branch(v(0, -2.2, 0), v(0, 1, 0), 1.45, 0.24, 0);
  for (let i = 0; i < 9; i++) {
    const ang = (i / 9) * Math.PI * 2 + rand() * 0.4;
    let p = v(0, -2.1, 0), r = 0.14;
    for (let k = 0; k < 3; k++) {
      const q = p.clone().add(v(Math.cos(ang) * (0.42 + rand() * 0.2), -0.1 - rand() * 0.16, Math.sin(ang) * (0.42 + rand() * 0.2)));
      wood.push({ a: p, b: q, r0: r, r1: r * 0.55 }); p = q; r *= 0.55;
    }
  }
  return { wood, leaves, tones };
}

function leafShape() {
  const s = new THREE.Shape();
  const right = [[0.18,-0.75],[0.42,-0.6],[0.24,-0.4],[0.55,-0.12],[0.3,0.02],[0.5,0.36],[0.22,0.42],[0.26,0.74],[0,1]];
  s.moveTo(0, -1);
  right.forEach(([x, y]) => s.lineTo(x, y));
  right.slice(0, -1).reverse().forEach(([x, y]) => s.lineTo(-x, y));
  return new THREE.ShapeGeometry(s);
}

function Tree({ progress, lite }: { progress: MutableRefObject<number>; lite: boolean }) {
  const group = useRef<THREE.Group>(null), woodRef = useRef<THREE.InstancedMesh>(null), leafRef = useRef<THREE.InstancedMesh>(null);
  const { wood, leaves, tones } = useMemo(() => grow(lite ? 4 : 5, lite ? 7 : 11), [lite]);
  const leafGeo = useMemo(leafShape, []);
  const born = useRef<number | null>(null);
  const size = useThree((s) => s.size);
  const wide = size.width >= 900;

  useLayoutEffect(() => {
    const o = new THREE.Object3D(), up = new THREE.Vector3(0, 1, 0);
    wood.forEach((s, i) => {
      const d = s.b.clone().sub(s.a), len = d.length();
      o.position.copy(s.a).addScaledVector(d, 0.5);
      o.quaternion.setFromUnitVectors(up, d.normalize());
      o.scale.set((s.r0 + s.r1) / 2, len * 1.08, (s.r0 + s.r1) / 2);
      o.updateMatrix(); woodRef.current!.setMatrixAt(i, o.matrix);
    });
    const ivory = new THREE.Color('#E8E2D6'), terra = new THREE.Color('#B9745F'), c = new THREE.Color();
    leaves.forEach((m, i) => {
      leafRef.current!.setMatrixAt(i, m);
      leafRef.current!.setColorAt(i, c.copy(tones[i] > 0.78 ? terra : ivory).multiplyScalar(0.7 + tones[i] * 0.3));
    });
    woodRef.current!.instanceMatrix.needsUpdate = true;
    leafRef.current!.instanceMatrix.needsUpdate = true;
  }, [wood, leaves, tones]);

  useFrame(({ clock, camera, pointer }) => {
    born.current ??= clock.elapsedTime;
    const t = clock.elapsedTime - born.current, p = progress.current;
    const growT = 1 - Math.pow(1 - Math.min(t / 2.4, 1), 3);
    const g = group.current!;
    g.scale.setScalar((wide ? 0.84 : 0.5) * (0.85 + growT * 0.15));
    g.position.set(wide ? 2.5 * (1 - p) : 0, wide ? -0.35 * (1 - p) : 1.45 * (1 - p), 0);
    g.rotation.y = Math.sin(t * 0.12) * 0.25 + p * 1.6 + pointer.x * 0.08;
    woodRef.current!.count = Math.max(1, Math.floor(wood.length * Math.min(1, growT * 1.3)));
    leafRef.current!.count = Math.floor(leaves.length * Math.max(0, growT * 1.5 - 0.5));
    camera.position.set(0, 0.2 + p * 1.4, 9 - p * 5);
    camera.lookAt(0, p * 1.2, 0);
  });

  return (
    <group ref={group}>
      <instancedMesh ref={woodRef} args={[undefined, undefined, wood.length]} frustumCulled={false}>
        <cylinderGeometry args={[0.82, 1.18, 1, lite ? 5 : 8]} />
        <meshStandardMaterial color="#B9745F" roughness={0.8} />
      </instancedMesh>
      <instancedMesh ref={leafRef} args={[leafGeo, undefined, leaves.length]} frustumCulled={false}>
        <meshStandardMaterial side={THREE.DoubleSide} roughness={0.65} emissive="#1D2A3D" emissiveIntensity={0.25} />
      </instancedMesh>
    </group>
  );
}

export default function OakTree({ progress, lite, active }: { progress: MutableRefObject<number>; lite: boolean; active: boolean }) {
  return (
    <Canvas aria-hidden frameloop={active ? 'always' : 'never'} dpr={[1, lite ? 1.25 : 1.75]} camera={{ fov: 42, position: [0, 0, 9] }} gl={{ antialias: !lite }}>
      <color attach="background" args={['#1D2A3D']} />
      <fog attach="fog" args={['#1D2A3D', 8, 16]} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 5, 4]} intensity={2.4} color="#FFFFFF" />
      <pointLight position={[-4, 0, 2]} intensity={25} color="#B9745F" />
      <Tree progress={progress} lite={lite} />
      <Sparkles count={lite ? 40 : 120} scale={[12, 8, 4]} size={2} speed={0.25} color="#E8E2D6" opacity={0.5} />
    </Canvas>
  );
}
