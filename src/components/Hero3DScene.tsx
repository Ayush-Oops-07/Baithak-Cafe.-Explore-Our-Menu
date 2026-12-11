import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export type HeroModelMode = 'mocktail' | 'pizza';

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/* ============================================================================
   1. REALISTIC MOCKTAIL 3D MODEL (Glass, Liquid Splash, Ice, Lime, Mint)
   ============================================================================ */

function createCocktailGlassPoints(): THREE.Vector2[] {
  return [
    new THREE.Vector2(0.0, -1.62),
    new THREE.Vector2(0.54, -1.62),
    new THREE.Vector2(0.56, -1.55),
    new THREE.Vector2(0.13, -1.46),
    new THREE.Vector2(0.07, -0.78),
    new THREE.Vector2(0.14, -0.62),
    new THREE.Vector2(0.54, -0.15),
    new THREE.Vector2(0.74, 0.72),
    new THREE.Vector2(0.82, 1.38),
    new THREE.Vector2(0.79, 1.4),
    new THREE.Vector2(0.7, 0.72),
    new THREE.Vector2(0.5, -0.12),
    new THREE.Vector2(0.12, -0.56),
    new THREE.Vector2(0.0, -0.59),
  ];
}

function createCocktailLiquidPoints(): THREE.Vector2[] {
  return [
    new THREE.Vector2(0.0, -0.54),
    new THREE.Vector2(0.11, -0.52),
    new THREE.Vector2(0.49, -0.11),
    new THREE.Vector2(0.68, 0.7),
    new THREE.Vector2(0.74, 1.06),
    new THREE.Vector2(0.0, 1.06),
  ];
}

const MintLeaf: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  color?: string;
}> = ({ position, rotation = [0, 0, 0], scale = 1, color = '#247a42' }) => {
  const geo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(0.16, 0.13, 0.0, 0.38);
    shape.quadraticCurveTo(-0.16, 0.13, 0, 0);
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.012,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 2,
    });
  }, []);

  return (
    <mesh geometry={geo} position={position} rotation={rotation} scale={scale} castShadow>
      <meshStandardMaterial color={color} roughness={0.38} metalness={0.04} />
    </mesh>
  );
};

const SplashCrown: React.FC<{ isCompact: boolean }> = ({ isCompact }) => {
  // Dynamic splash arcs inspired by commercial beverage photography
  const splashArcs = useMemo(() => {
    const curves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.38, 1.04, 0.18),
        new THREE.Vector3(0.56, 1.48, 0.28),
        new THREE.Vector3(0.72, 1.88, 0.16),
        new THREE.Vector3(0.86, 2.08, 0.05),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.32, 1.05, 0.24),
        new THREE.Vector3(-0.54, 1.54, 0.34),
        new THREE.Vector3(-0.68, 1.92, 0.22),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.08, 1.04, -0.34),
        new THREE.Vector3(0.18, 1.58, -0.52),
        new THREE.Vector3(0.32, 1.98, -0.44),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.52, 1.02, -0.15),
        new THREE.Vector3(0.82, 1.38, -0.22),
        new THREE.Vector3(1.04, 1.62, -0.14),
      ]),
    ];
    return curves.map((c) => new THREE.TubeGeometry(c, 22, 0.045, 10, false));
  }, []);

  const droplets = useMemo(
    () => [
      { pos: [0.95, 2.18, 0.02] as [number, number, number], r: 0.055 },
      { pos: [0.78, 2.28, 0.22] as [number, number, number], r: 0.038 },
      { pos: [-0.76, 2.04, 0.18] as [number, number, number], r: 0.05 },
      { pos: [-0.52, 2.22, -0.1] as [number, number, number], r: 0.035 },
      { pos: [0.36, 2.12, -0.42] as [number, number, number], r: 0.048 },
      { pos: [1.14, 1.72, -0.12] as [number, number, number], r: 0.044 },
      { pos: [-0.95, 1.55, 0.36] as [number, number, number], r: 0.04 },
      { pos: [0.16, 1.88, 0.56] as [number, number, number], r: 0.036 },
      { pos: [0.62, 1.68, 0.54] as [number, number, number], r: 0.032 },
      { pos: [-0.28, 1.78, -0.58] as [number, number, number], r: 0.034 },
    ],
    []
  );

  return (
    <group>
      {splashArcs.map((geo, idx) => (
        <mesh key={idx} geometry={geo}>
          <meshPhysicalMaterial
            color="#10b981"
            emissive="#047857"
            emissiveIntensity={0.18}
            transmission={0.68}
            transparent
            opacity={0.92}
            roughness={0.08}
            ior={1.34}
            thickness={0.4}
          />
        </mesh>
      ))}
      {(isCompact ? droplets.slice(0, 6) : droplets).map((d, idx) => (
        <mesh key={idx} position={d.pos}>
          <sphereGeometry args={[d.r, 14, 14]} />
          <meshPhysicalMaterial
            color="#34d399"
            transmission={0.72}
            transparent
            opacity={0.95}
            roughness={0.05}
            ior={1.34}
          />
        </mesh>
      ))}
    </group>
  );
};

const MocktailModel: React.FC<{ active: boolean; isCompact: boolean }> = ({
  active,
  isCompact,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const progressRef = useRef(active ? 1 : 0);

  const glassGeo = useMemo(() => new THREE.LatheGeometry(createCocktailGlassPoints(), 48), []);
  const liquidGeo = useMemo(() => new THREE.LatheGeometry(createCocktailLiquidPoints(), 40), []);

  // Condensation beads on glass exterior
  const condensation = useMemo(() => {
    const beads: [number, number, number, number][] = [];
    for (let i = 0; i < (isCompact ? 16 : 32); i++) {
      const a = (i / (isCompact ? 16 : 32)) * Math.PI * 2 + (i % 3) * 0.4;
      const y = -0.1 + ((i * 0.19) % 1.05);
      const r = 0.51 + (y + 0.1) * 0.2;
      beads.push([Math.cos(a) * r, y, Math.sin(a) * r, 0.015 + (i % 3) * 0.006]);
    }
    return beads;
  }, [isCompact]);

  useFrame((state, delta) => {
    const target = active ? 1 : 0;
    progressRef.current = THREE.MathUtils.lerp(progressRef.current, target, delta * 4.5);
    const p = progressRef.current;

    if (groupRef.current) {
      groupRef.current.visible = p > 0.02;
      const s = THREE.MathUtils.lerp(0.25, 1, p);
      groupRef.current.scale.setScalar(s);
      groupRef.current.position.y = THREE.MathUtils.lerp(-1.2, -0.1, p);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(-0.4, -0.16, p);
      groupRef.current.rotation.y = (1 - p) * Math.PI * 1.4 + Math.sin(state.clock.elapsedTime * 0.45) * 0.16;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.8} floatIntensity={0.26} rotationIntensity={0.14}>
        {/* Crystal Cocktail Glass */}
        <mesh geometry={glassGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.94}
            transparent
            opacity={1}
            roughness={0.04}
            ior={1.52}
            thickness={0.24}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>

        {/* Emerald-Lime Sparkling Mocktail Liquid */}
        <mesh geometry={liquidGeo}>
          <meshPhysicalMaterial
            color="#0d9488"
            emissive="#065f46"
            emissiveIntensity={0.12}
            transmission={0.62}
            transparent
            opacity={0.94}
            roughness={0.1}
            ior={1.34}
            thickness={0.85}
          />
        </mesh>

        {/* Berry/Grenadine Sunset Base Swirl */}
        <mesh position={[0, -0.12, 0]}>
          <coneGeometry args={[0.42, 0.56, 32]} />
          <meshPhysicalMaterial
            color="#e11d48"
            transmission={0.5}
            transparent
            opacity={0.65}
            roughness={0.15}
          />
        </mesh>

        {/* Condensation Droplets */}
        {condensation.map(([x, y, z, r], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <sphereGeometry args={[r, 8, 8]} />
            <meshPhysicalMaterial color="#ffffff" transmission={0.9} transparent roughness={0.05} />
          </mesh>
        ))}

        {/* Ice Cubes Floating Inside */}
        {[
          [-0.2, 0.78, 0.16, 0.3],
          [0.24, 0.9, -0.1, -0.4],
          [0.02, 1.02, 0.24, 0.6],
        ].map(([x, y, z, rot], idx) => (
          <mesh key={idx} position={[x, y, z]} rotation={[rot, rot * 1.4, 0.2]}>
            <boxGeometry args={[0.25, 0.25, 0.25]} />
            <meshPhysicalMaterial
              color="#ecfeff"
              transmission={0.9}
              transparent
              roughness={0.08}
              ior={1.31}
              thickness={0.3}
            />
          </mesh>
        ))}

        {/* Dynamic 3D Splash Crown */}
        <SplashCrown isCompact={isCompact} />

        {/* Fresh Lime Wheel on Rim */}
        <group position={[-0.76, 1.38, 0.08]} rotation={[0.2, 0.4, 0.45]}>
          <mesh>
            <cylinderGeometry args={[0.3, 0.3, 0.055, 28]} />
            <meshStandardMaterial color="#65a30d" roughness={0.38} />
          </mesh>
          <mesh position={[0, 0.002, 0]}>
            <cylinderGeometry args={[0.25, 0.25, 0.06, 28]} />
            <meshStandardMaterial color="#bef264" roughness={0.3} />
          </mesh>
        </group>

        {/* Brushed Caramel Gold Straw */}
        <mesh position={[0.32, 1.32, -0.06]} rotation={[0.08, 0, -0.26]} castShadow>
          <cylinderGeometry args={[0.036, 0.036, 1.95, 20]} />
          <meshStandardMaterial color="#C89B66" metalness={0.86} roughness={0.22} />
        </mesh>

        {/* Floating Mint Leaves & Citrus Wedges */}
        <MintLeaf position={[-0.95, 0.72, 0.55]} rotation={[0.4, 0.7, -0.3]} scale={1.35} />
        <MintLeaf position={[0.98, 0.42, 0.42]} rotation={[-0.3, -0.5, 0.5]} scale={1.2} />
        <MintLeaf position={[0.18, 1.42, 0.52]} rotation={[0.7, 0.2, -0.2]} scale={1.15} />
      </Float>

      <Sparkles count={isCompact ? 14 : 26} scale={[3.8, 3.8, 2.8]} size={2} speed={0.4} color="#34d399" />
    </group>
  );
};

/* ============================================================================
   2. REALISTIC STONE-BAKED PIZZA 3D MODEL (Wooden Peel, Crust, Cheese, Toppings)
   ============================================================================ */

const PizzaModel: React.FC<{ active: boolean; isCompact: boolean }> = ({
  active,
  isCompact,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const progressRef = useRef(active ? 1 : 0);

  const toppings = useMemo(() => {
    const olives: [number, number, number][] = [
      [-0.55, 0.14, -0.25],
      [0.42, 0.14, -0.52],
      [-0.18, 0.14, 0.62],
      [0.62, 0.14, 0.22],
      [-0.68, 0.14, 0.32],
      [0.12, 0.14, -0.12],
      [-0.22, 0.14, -0.68],
      [0.36, 0.14, 0.54],
    ];
    const paneer: [number, number, number, number][] = [
      [0.24, 0.16, -0.34, 0.4],
      [-0.44, 0.16, 0.1, 0.9],
      [0.48, 0.16, 0.04, 0.2],
      [-0.08, 0.16, 0.34, 1.1],
      [-0.38, 0.16, -0.46, 0.6],
      [0.14, 0.16, 0.68, 0.3],
    ];
    const peppers: [number, number, number, number][] = [
      [-0.14, 0.15, -0.36, 0.5],
      [0.54, 0.15, -0.22, 1.2],
      [-0.58, 0.15, -0.02, 0.2],
      [0.26, 0.15, 0.3, 0.9],
      [-0.36, 0.15, 0.52, 1.4],
    ];
    const corn: [number, number, number][] = [
      [-0.32, 0.14, -0.18],
      [0.06, 0.14, 0.14],
      [0.34, 0.14, -0.06],
      [-0.06, 0.14, -0.52],
      [0.46, 0.14, 0.36],
      [-0.52, 0.14, 0.44],
      [0.18, 0.14, 0.48],
      [-0.26, 0.14, 0.22],
      [0.64, 0.14, -0.04],
    ];
    return { olives, paneer, peppers, corn };
  }, []);

  useFrame((state, delta) => {
    const target = active ? 1 : 0;
    progressRef.current = THREE.MathUtils.lerp(progressRef.current, target, delta * 4.5);
    const p = progressRef.current;

    if (groupRef.current) {
      groupRef.current.visible = p > 0.02;
      const s = THREE.MathUtils.lerp(0.25, 1.05, p);
      groupRef.current.scale.setScalar(s);
      groupRef.current.position.y = THREE.MathUtils.lerp(1.2, 0.05, p);
      // Tilted dramatically toward camera like a hero product shot
      groupRef.current.rotation.x = THREE.MathUtils.lerp(0.2, 0.72, p);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(0.35, -0.16, p);
      groupRef.current.rotation.y = (1 - p) * -Math.PI * 1.4 + Math.sin(state.clock.elapsedTime * 0.45) * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.6} floatIntensity={0.22} rotationIntensity={0.12}>
        {/* Artisanal Wooden Pizza Peel / Paddle */}
        <group position={[0, -0.06, 0]}>
          <mesh receiveShadow castShadow>
            <cylinderGeometry args={[1.45, 1.42, 0.07, 48]} />
            <meshStandardMaterial color="#7c4a28" roughness={0.62} metalness={0.04} />
          </mesh>
          {/* Wooden Peel Handle */}
          <mesh position={[0, 0, 1.85]} castShadow>
            <boxGeometry args={[0.32, 0.065, 1.05]} />
            <meshStandardMaterial color="#6b3e20" roughness={0.65} />
          </mesh>
        </group>

        {/* Hand-Stretched Crust Base & Golden Cornicione Rim */}
        <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.22, 1.24, 0.09, 48]} />
          <meshStandardMaterial color="#d99b52" roughness={0.58} />
        </mesh>
        <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[1.14, 0.12, 18, 48]} />
          <meshStandardMaterial color="#cf873c" roughness={0.52} />
        </mesh>

        {/* Rich Marinara Tomato Sauce Layer */}
        <mesh position={[0, 0.082, 0]}>
          <cylinderGeometry args={[1.07, 1.07, 0.02, 40]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.35} />
        </mesh>

        {/* Bubbling Melted Mozzarella Cheese Layer */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[1.02, 1.02, 0.025, 40]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.28} metalness={0.04} />
        </mesh>

        {/* Extra Melted Cheese Patches */}
        {[
          [-0.4, 0.12, -0.3, 0.34],
          [0.35, 0.12, 0.25, 0.36],
          [0.2, 0.12, -0.45, 0.28],
          [-0.25, 0.12, 0.42, 0.32],
        ].map(([x, y, z, r], idx) => (
          <mesh key={idx} position={[x, y, z]} scale={[1, 0.25, 1]}>
            <sphereGeometry args={[r, 16, 12]} />
            <meshStandardMaterial color="#fde68a" roughness={0.24} />
          </mesh>
        ))}

        {/* Black Olive Rings */}
        {toppings.olives.map(([x, y, z], idx) => (
          <mesh key={`ol-${idx}`} position={[x, y, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.075, 0.028, 10, 18]} />
            <meshStandardMaterial color="#18181b" roughness={0.32} />
          </mesh>
        ))}

        {/* Spiced Paneer Cubes */}
        {toppings.paneer.map(([x, y, z, rot], idx) => (
          <mesh key={`pan-${idx}`} position={[x, y, z]} rotation={[0.1, rot, 0.08]} castShadow>
            <boxGeometry args={[0.15, 0.1, 0.15]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.42} />
          </mesh>
        ))}

        {/* Red Bell Pepper Strips */}
        {toppings.peppers.map(([x, y, z, rot], idx) => (
          <mesh key={`pep-${idx}`} position={[x, y, z]} rotation={[0.05, rot, 0.1]} castShadow>
            <boxGeometry args={[0.22, 0.045, 0.07]} />
            <meshStandardMaterial color="#dc2626" roughness={0.3} />
          </mesh>
        ))}

        {/* Golden Sweet Corn Kernels */}
        {toppings.corn.map(([x, y, z], idx) => (
          <mesh key={`crn-${idx}`} position={[x, y, z]}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshStandardMaterial color="#facc15" roughness={0.28} />
          </mesh>
        ))}

        {/* Floating Fresh Basil Leaves & Oregano Sparks Above the Crust */}
        <MintLeaf position={[-0.45, 0.48, 0.25]} rotation={[0.8, 0.4, 0.2]} scale={1.15} color="#15803d" />
        <MintLeaf position={[0.42, 0.56, -0.18]} rotation={[0.5, -0.6, -0.3]} scale={1.1} color="#166534" />
        <MintLeaf position={[0.08, 0.68, 0.44]} rotation={[1.0, 0.2, 0.4]} scale={1.0} color="#15803d" />
      </Float>

      <Sparkles count={isCompact ? 14 : 24} scale={[3.4, 2.8, 3.4]} size={2} speed={0.35} color="#f59e0b" />
    </group>
  );
};

/* ============================================================================
   3. STAGE CONTROLLER (Mouse Parallax + Smooth Mocktail <-> Pizza Transition)
   ============================================================================ */

const HeroStage: React.FC<{
  mode: HeroModelMode;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  isCompact: boolean;
}> = ({ mode, mouseRef, isCompact }) => {
  const stageRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (stageRef.current) {
      const targetRotY = mouseRef.current.x * 0.36;
      const targetRotX = -mouseRef.current.y * 0.18;
      stageRef.current.rotation.y = THREE.MathUtils.lerp(
        stageRef.current.rotation.y,
        targetRotY,
        delta * 3.2
      );
      stageRef.current.rotation.x = THREE.MathUtils.lerp(
        stageRef.current.rotation.x,
        targetRotX,
        delta * 3.2
      );
    }
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      mouseRef.current.x * 0.32,
      delta * 2.5
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      0.35 + mouseRef.current.y * 0.2,
      delta * 2.5
    );
    state.camera.lookAt(0, 0.05, 0);
  });

  return (
    <group ref={stageRef}>
      <MocktailModel active={mode === 'mocktail'} isCompact={isCompact} />
      <PizzaModel active={mode === 'pizza'} isCompact={isCompact} />
    </group>
  );
};

const FallbackVisual: React.FC<{ mode: HeroModelMode }> = ({ mode }) => (
  <div className="relative flex h-full w-full items-center justify-center">
    <div className="relative h-72 w-56 overflow-hidden border border-[#211812]/15 bg-[#FFFAF2] p-2.5 shadow-xl sm:h-80 sm:w-64">
      <img
        src={mode === 'pizza' ? '/assets/cafe/real-pizza.webp' : '/assets/food/classic-virgin-mojito.webp'}
        alt={mode === 'pizza' ? 'Stone-baked pizza at Baithak Cafe' : 'Signature mocktail at Baithak Cafe'}
        className="h-full w-full object-cover transition-opacity duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#211812]/75 via-transparent to-transparent" />
      <div className="absolute bottom-4 left-4 right-4 text-center">
        <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#FFFAF2]">
          {mode === 'pizza' ? 'Stone-Baked Pizza' : 'Handcrafted Mocktails'}
        </span>
      </div>
    </div>
  </div>
);

export const Hero3DScene: React.FC<{ mode: HeroModelMode }> = ({ mode }) => {
  const mouseRef = useRef({ x: 0, y: 0 });
  const [canRender3D, setCanRender3D] = useState(true);
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const compact = window.innerWidth < 768;
    const lowCores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency <= 2;
    setIsCompact(compact);

    if (reduced || lowCores) {
      setCanRender3D(false);
      return;
    }

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setCanRender3D(false);
    } catch {
      setCanRender3D(false);
    }

    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  if (!canRender3D) {
    return <FallbackVisual mode={mode} />;
  }

  return (
    <WebGLErrorBoundary fallback={<FallbackVisual mode={mode} />}>
      <div className="h-full w-full" data-cursor="3D">
        <Canvas
          shadows={!isCompact}
          dpr={isCompact ? [1, 1.35] : [1, 1.85]}
          camera={{ position: [0, 0.35, 5.2], fov: 39 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.8} color="#fff7ed" />
          <spotLight
            position={[4.5, 6.5, 4.5]}
            angle={0.44}
            penumbra={0.78}
            intensity={2.7}
            color="#fffaf2"
            castShadow={!isCompact}
          />
          <pointLight position={[-3.6, 1.8, -2.5]} intensity={2.1} color="#C89B66" />
          <pointLight position={[2.4, -1.8, 2.8]} intensity={1.2} color="#70452D" />

          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.5}
              color="#ffffff"
              scale={[5, 8, 1]}
              position={[3.5, 2.5, 3]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#C89B66"
              scale={[4, 6, 1]}
              position={[-4, 1, -2]}
              target={[0, 0, 0]}
            />
          </Environment>

          <HeroStage mode={mode} mouseRef={mouseRef} isCompact={isCompact} />

          <ContactShadows
            position={[0, -1.82, 0]}
            opacity={0.34}
            scale={5.4}
            blur={2.5}
            far={3}
            color="#4a2e1d"
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
