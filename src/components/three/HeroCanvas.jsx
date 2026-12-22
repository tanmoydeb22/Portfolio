import { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import ObsidianMonolith from './ObsidianMonolith';

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

export default function HeroCanvas({
  pointerRef,
  scrollProgressRef,
  isMobile = false,
  mode,
  selected,
  onSelectChange,
  onDragStateChange,
  onHoverChange,
  resetSignal,
  fallback,
}) {
  const baseZ = isMobile ? 6.15 : 6.85;

  return (
    <CanvasErrorBoundary fallback={fallback}>
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 1.75]}
        camera={{ position: [0, 0.06, baseZ], fov: 36, near: 0.1, far: 30 }}
        onPointerMissed={() => onSelectChange?.(false)}
        onContextMenu={(e) => e.preventDefault()}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.18,
        }}
        className="h-full w-full touch-none select-none"
      >
        <Suspense fallback={null}>
          {/* Atmospheric depth falloff */}
          <fog attach="fog" args={['#0A0A0C', 5.6, 12.2]} />

          {/* Studio lighting: warm tungsten amber key + bone-white rim + architectural fill */}
          <ambientLight intensity={0.44} color="#EDEAE3" />
          <directionalLight
            position={[4.2, 3.8, 3.8]}
            intensity={3.7}
            color="#FFB347"
          />
          <directionalLight
            position={[-4.2, 2.2, 2.8]}
            intensity={1.7}
            color="#EDEAE3"
          />
          <directionalLight
            position={[0.6, -2.5, -3.5]}
            intensity={1.4}
            color="#D99B4E"
          />
          <pointLight
            position={[2.0, 0.8, 3.0]}
            intensity={2.1}
            distance={9}
            color="#FFB347"
          />

          {/* Procedural HDRI environment — lightweight 128px on mobile for instant 60fps */}
          <Environment resolution={isMobile ? 128 : 256} frames={1}>
            <Lightformer
              form="rect"
              intensity={3.8}
              color="#FFB347"
              scale={[6, 2.2, 1]}
              position={[4.5, 3.2, 2.5]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.5}
              color="#EDEAE3"
              scale={[5, 5, 1]}
              position={[-4, 3.8, -3]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={0.95}
              color="#EDEAE3"
              scale={[8, 1, 1]}
              position={[0, 5.5, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={0.48}
              color="#3A2814"
              scale={[10, 4, 1]}
              position={[0, -4, 2]}
              rotation={[-Math.PI / 2, 0, 0]}
            />
          </Environment>

          <ObsidianMonolith
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
            baseCameraZ={baseZ}
            mode={mode}
            selected={selected}
            onSelectChange={onSelectChange}
            onDragStateChange={onDragStateChange}
            onHoverChange={onHoverChange}
            resetSignal={resetSignal}
          />

          {!isMobile && (
            <ContactShadows
              position={[0, -2.05, 0]}
              opacity={0.5}
              scale={9}
              blur={2.8}
              far={4.4}
              color="#000000"
            />
          )}
        </Suspense>
      </Canvas>
    </CanvasErrorBoundary>
  );
}
