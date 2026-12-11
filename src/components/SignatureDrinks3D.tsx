import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Sparkles as SparklesIcon } from 'lucide-react';
import * as THREE from 'three';
import { MENU_ITEMS } from '../data/menu';
import { useCart } from '../context/CartContext';
import { MagneticButton } from './MagneticButton';

interface SignatureDrinkConfig {
  id: string;
  liquidColor: string;
  accentColor: string;
  glowClass: string;
  subtitle: string;
  garnish: 'lime' | 'strawberry' | 'mint' | 'mango';
  notes: string[];
}

const SIGNATURE_CONFIGS: SignatureDrinkConfig[] = [
  {
    id: 'blue-lagoon',
    liquidColor: '#0ea5e9',
    accentColor: '#38bdf8',
    glowClass: 'from-sky-500/25 via-cyan-500/10 to-transparent',
    subtitle: 'Signature Azure Cooler',
    garnish: 'lime',
    notes: ['Blue Curaçao Notes', 'Zesty Lemonade', 'Crushed Ice & Mint'],
  },
  {
    id: 'strawberry-storm',
    liquidColor: '#e11d48',
    accentColor: '#fb7185',
    glowClass: 'from-rose-500/25 via-pink-500/10 to-transparent',
    subtitle: 'Crimson Berry Fizz',
    garnish: 'strawberry',
    notes: ['Sweet Strawberry', 'Lime Mist', 'Wild Honey Finish'],
  },
  {
    id: 'classic-virgin-mojito',
    liquidColor: '#10b981',
    accentColor: '#34d399',
    glowClass: 'from-emerald-500/25 via-lime-500/10 to-transparent',
    subtitle: 'Hand-Muddled Classic',
    garnish: 'mint',
    notes: ['Garden Mint Leaves', 'Fresh Lemon Press', 'Sparkling Fizz'],
  },
  {
    id: 'mango-shake',
    liquidColor: '#f59e0b',
    accentColor: '#fbbf24',
    glowClass: 'from-amber-500/25 via-yellow-500/10 to-transparent',
    subtitle: 'Golden Velvet Shake',
    garnish: 'mango',
    notes: ['Rich Mango Pulp', 'Chilled Thick Cream', 'Silky Crown'],
  },
];

const SignatureDrinkModel: React.FC<{ config: SignatureDrinkConfig }> = ({ config }) => {
  const groupRef = useRef<THREE.Group>(null);
  const liquidMatRef = useRef<THREE.MeshPhysicalMaterial>(null);

  const glassGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, -1.65),
      new THREE.Vector2(0.58, -1.65),
      new THREE.Vector2(0.6, -1.58),
      new THREE.Vector2(0.14, -1.5),
      new THREE.Vector2(0.08, -0.7),
      new THREE.Vector2(0.16, -0.54),
      new THREE.Vector2(0.56, 0.05),
      new THREE.Vector2(0.72, 1.32),
      new THREE.Vector2(0.69, 1.34),
      new THREE.Vector2(0.53, 0.06),
      new THREE.Vector2(0.14, -0.5),
      new THREE.Vector2(0, -0.54),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  const liquidGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, -0.49),
      new THREE.Vector2(0.13, -0.47),
      new THREE.Vector2(0.51, 0.06),
      new THREE.Vector2(0.66, 1.08),
      new THREE.Vector2(0, 1.08),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);

  const targetColor = useMemo(() => new THREE.Color(config.liquidColor), [config.liquidColor]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.35;
    }
    if (liquidMatRef.current) {
      liquidMatRef.current.color.lerp(targetColor, delta * 4);
    }
  });

  const isShake = config.garnish === 'mango';

  return (
    <group ref={groupRef} position={[0, 0.05, 0]}>
      <Float speed={1.8} floatIntensity={0.28} rotationIntensity={0.2}>
        {/* Outer Crystal Glass */}
        <mesh geometry={glassGeo}>
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.92}
            transparent
            opacity={1}
            roughness={0.05}
            ior={1.5}
            thickness={0.22}
            clearcoat={1}
          />
        </mesh>

        {/* Colored Beverage Liquid */}
        <mesh geometry={liquidGeo}>
          <meshPhysicalMaterial
            ref={liquidMatRef}
            color={config.liquidColor}
            transmission={isShake ? 0.08 : 0.62}
            transparent={!isShake}
            opacity={isShake ? 1 : 0.92}
            roughness={isShake ? 0.25 : 0.12}
            ior={1.34}
            thickness={0.8}
          />
        </mesh>

        {/* Cream foam top for Mango Shake OR Floating Ice Cubes for Mocktails */}
        {isShake ? (
          <mesh position={[0, 1.12, 0]}>
            <sphereGeometry args={[0.6, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
            <meshStandardMaterial color="#fff8eb" roughness={0.45} />
          </mesh>
        ) : (
          <group position={[0, 0.85, 0]}>
            {[
              [-0.18, 0.05, 0.12],
              [0.16, -0.02, -0.14],
              [0.02, 0.12, 0.2],
            ].map((pos, idx) => (
              <mesh
                key={idx}
                position={pos as [number, number, number]}
                rotation={[0.3 * idx, 0.5 * idx, 0.2]}
              >
                <boxGeometry args={[0.22, 0.22, 0.22]} />
                <meshPhysicalMaterial
                  color="#eefaff"
                  transmission={0.88}
                  transparent
                  roughness={0.08}
                  ior={1.31}
                />
              </mesh>
            ))}
          </group>
        )}

        {/* Citrus / Berry Rim Garnish */}
        <mesh position={[-0.64, 1.32, 0.05]} rotation={[0.2, 0.3, 0.5]}>
          <cylinderGeometry args={[0.24, 0.24, 0.045, 24]} />
          <meshStandardMaterial
            color={
              config.garnish === 'strawberry'
                ? '#e11d48'
                : config.garnish === 'mango'
                  ? '#f59e0b'
                  : '#84cc16'
            }
            roughness={0.35}
          />
        </mesh>

        {/* Metallic Straw */}
        <mesh position={[0.24, 1.28, -0.06]} rotation={[0.05, 0, -0.22]}>
          <cylinderGeometry args={[0.032, 0.032, 1.75, 16]} />
          <meshStandardMaterial color="#e2c391" metalness={0.88} roughness={0.2} />
        </mesh>

        <Sparkles count={22} scale={[3.2, 3.2, 2.2]} size={2.2} speed={0.4} color={config.accentColor} />
      </Float>
    </group>
  );
};

export const SignatureDrinks3D: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [enable3D, setEnable3D] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowCores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency <= 2;
    if (reduced || lowCores) {
      setEnable3D(false);
      return;
    }
    try {
      const c = document.createElement('canvas');
      if (!c.getContext('webgl2') && !c.getContext('webgl')) setEnable3D(false);
    } catch {
      setEnable3D(false);
    }
  }, []);

  const activeConfig = SIGNATURE_CONFIGS[activeIndex];
  const activeItem = MENU_ITEMS.find((m) => m.id === activeConfig.id) ?? MENU_ITEMS[0];

  return (
    <section className="relative overflow-hidden border-t border-[#211812]/10 bg-[#EFE4D3] py-20 text-[#211812] sm:py-28">
      {/* Animated Ambient Drink Aura */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-radial ${activeConfig.glowClass} blur-[120px] transition-all duration-700`}
        style={{
          background: `radial-gradient(circle, ${activeConfig.liquidColor}22 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#211812]/12 pb-8 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#70452D]">
              <SparklesIcon className="h-3.5 w-3.5 text-[#C89B66]" />
              <span>3D Signature Showcase</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#211812] sm:text-5xl">
              Poured in <span className="italic text-[#70452D]">Three Dimensions</span>
            </h2>
          </div>

          {/* Drink Selector Tabs — horizontal scroll on mobile */}
          <div className="no-scrollbar flex w-full gap-2 overflow-x-auto pb-1 md:w-auto md:flex-wrap md:pb-0">
            {SIGNATURE_CONFIGS.map((cfg, idx) => {
              const item = MENU_ITEMS.find((m) => m.id === cfg.id);
              const selected = idx === activeIndex;
              return (
                <button
                  key={cfg.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`shrink-0 border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                    selected
                      ? 'border-[#211812] bg-[#211812] text-[#FFFAF2]'
                      : 'border-[#211812]/18 bg-[#FFFAF2] text-[#211812]/80 hover:border-[#70452D] hover:text-[#211812]'
                  }`}
                >
                  {item?.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Showcase Stage */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 sm:mt-12 lg:grid-cols-12 lg:gap-10">
          {/* Interactive 3D Glass */}
          <div className="relative h-[340px] w-full border border-[#211812]/12 bg-[#FFFAF2]/80 shadow-sm sm:h-[440px] lg:col-span-5">
            {enable3D ? (
              <Canvas
                dpr={[1, 1.65]}
                camera={{ position: [0, 0.2, 4.9], fov: 36 }}
                gl={{ antialias: true, alpha: true }}
              >
                <ambientLight intensity={0.75} />
                <spotLight position={[4, 6, 4]} intensity={2.4} angle={0.45} penumbra={0.7} />
                <pointLight position={[-3, 1, -2]} intensity={1.8} color={activeConfig.accentColor} />
                <Environment resolution={128}>
                  <Lightformer
                    form="rect"
                    intensity={2.2}
                    color="#fffaf2"
                    scale={[4, 8, 1]}
                    position={[3, 2, 3]}
                    target={[0, 0, 0]}
                  />
                </Environment>
                <SignatureDrinkModel config={activeConfig} />
                <ContactShadows position={[0, -1.7, 0]} opacity={0.3} scale={4.5} blur={2.4} color="#4a2e1d" />
              </Canvas>
            ) : (
              <div className="flex h-full items-center justify-center p-6">
                <img
                  src={activeItem.image}
                  alt={activeItem.name}
                  className="h-full max-h-80 w-full object-cover"
                />
              </div>
            )}
            <div className="pointer-events-none absolute bottom-3 left-3 border border-[#211812]/15 bg-[#FFFAF2]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#70452D]">
              3D Glass Preview
            </div>
          </div>

          {/* Product Details + Large Food Photography */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8"
              >
                <div className="overflow-hidden border border-[#211812]/12 bg-[#FFFAF2] p-2.5 shadow-sm md:col-span-6">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={activeItem.image}
                      alt={activeItem.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                <div className="md:col-span-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#70452D]">
                    {activeConfig.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-[#211812] sm:text-4xl">
                    {activeItem.name}
                  </h3>
                  <p className="mt-2.5 font-serif text-3xl font-semibold text-[#70452D]">
                    ₹{activeItem.price}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#211812]/78">
                    {activeItem.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#211812]/12 pt-4">
                    {activeConfig.notes.map((note) => (
                      <li
                        key={note}
                        className="flex items-center gap-2.5 text-xs font-medium tracking-wider text-[#211812]/80"
                      >
                        <span
                          className="h-1.5 w-1.5 rotate-45"
                          style={{ backgroundColor: activeConfig.accentColor }}
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <MagneticButton
                      onClick={() => addToCart(activeItem)}
                      className="inline-flex w-full items-center justify-center gap-2.5 bg-[#211812] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FFFAF2] transition-colors hover:bg-[#70452D] sm:w-auto"
                    >
                      <Plus className="h-4 w-4 text-[#C89B66]" />
                      <span>Add to Order — ₹{activeItem.price}</span>
                    </MagneticButton>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
