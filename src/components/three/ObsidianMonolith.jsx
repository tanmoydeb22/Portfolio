import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Interactive faceted obsidian diamond wrapped in a precision amber
 * data-node lattice. Supports click-to-select glow, direct drag-to-move
 * across the entire hero stage, 360-degree drag rotation with throw inertia,
 * subtle pointer tracking when idle, and smooth reset back to center.
 */
export default function ObsidianMonolith({
  pointerRef,
  scrollProgressRef,
  baseCameraZ = 6.85,
  mode = 'move', // 'move' | 'rotate'
  selected,
  onSelectChange,
  onDragStateChange,
  onHoverChange,
  resetSignal,
}) {
  const rootRef = useRef(null);
  const latticeRef = useRef(null);
  const ringRef = useRef(null);
  const selectRingRef = useRef(null);
  const diamondMatRef = useRef(null);
  const { camera, size, gl } = useThree();

  // Persistent interactive physics state (zero React re-renders per frame)
  const stateRef = useRef({
    hovered: false,
    dragging: false,
    dragMode: 'move',
    targetPos: new THREE.Vector3(0, 0.04, 0),
    currentPos: new THREE.Vector3(0, 0.04, 0),
    userRotX: 0.18,
    userRotY: 0,
    velRotX: 0,
    velRotY: 0,
    smoothTiltX: 0,
    smoothTiltY: 0,
    lastMoveTime: 0,
    dragOffset: new THREE.Vector3(),
    lastPointer: { x: 0, y: 0 },
  });

  // Helper: normalize an angle to [-PI, PI] so resets always take the shortest path
  const normalizeAngle = (a) => {
    const wrapped = ((a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    return wrapped;
  };

  // Reset diamond smoothly to center along shortest angular path (never unwinds multiple turns)
  useEffect(() => {
    if (!resetSignal) return;
    const s = stateRef.current;
    if (rootRef.current) {
      rootRef.current.rotation.y = normalizeAngle(rootRef.current.rotation.y);
      rootRef.current.rotation.x = normalizeAngle(rootRef.current.rotation.x);
    }
    s.targetPos.set(0, 0.04, 0);
    s.userRotX = 0.18;
    s.userRotY = 0;
    s.velRotX = 0;
    s.velRotY = 0;
  }, [resetSignal]);

  // Helper: project screen client coordinates onto the z = 0 world plane
  const clientToWorldOnZ0 = (clientX, clientY) => {
    const rect = gl.domElement.getBoundingClientRect();
    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
    const vec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera);
    const dir = vec.sub(camera.position).normalize();
    const t = -camera.position.z / dir.z;
    return camera.position.clone().add(dir.multiplyScalar(t));
  };

  // Global window pointer listeners while dragging so fast drags never drop
  useEffect(() => {
    const onPointerMove = (e) => {
      const s = stateRef.current;
      if (!s.dragging) return;

      const dx = e.clientX - s.lastPointer.x;
      const dy = e.clientY - s.lastPointer.y;
      s.lastPointer.x = e.clientX;
      s.lastPointer.y = e.clientY;
      s.lastMoveTime = performance.now();

      if (s.dragMode === 'move') {
        const worldPt = clientToWorldOnZ0(e.clientX, e.clientY);
        const nextX = worldPt.x + s.dragOffset.x;
        const nextY = worldPt.y + s.dragOffset.y;

        // Generous stage bounds proportional to camera frustum (z = 6.45)
        const aspect = size.width / Math.max(size.height, 1);
        const maxY = 0.85;
        const maxX = Math.min(Math.max(aspect * 1.4, 2.4), 4.6);

        s.targetPos.x = THREE.MathUtils.clamp(nextX, -maxX, maxX);
        s.targetPos.y = THREE.MathUtils.clamp(nextY, -maxY, maxY);

        // Subtle, controlled weighted spin as you drag it through space
        s.velRotY = THREE.MathUtils.clamp(dx * 0.0045, -0.08, 0.08);
        s.velRotX = THREE.MathUtils.clamp(dy * 0.0035, -0.06, 0.06);
        s.userRotY += dx * 0.0038;
        s.userRotX = THREE.MathUtils.clamp(s.userRotX + dy * 0.003, -1.2, 1.2);
      } else {
        // Pure 360-degree free orbit rotation with controlled throw momentum
        s.userRotY += dx * 0.01;
        s.userRotX = THREE.MathUtils.clamp(s.userRotX + dy * 0.01, -Math.PI * 0.85, Math.PI * 0.85);
        s.velRotY = THREE.MathUtils.clamp(dx * 0.009, -0.16, 0.16);
        s.velRotX = THREE.MathUtils.clamp(dy * 0.008, -0.14, 0.14);
      }
    };

    const onPointerUp = () => {
      const s = stateRef.current;
      if (!s.dragging) return;
      s.dragging = false;
      // If pointer stopped before releasing, don't inject residual throw spin
      if (performance.now() - s.lastMoveTime > 75) {
        s.velRotX = 0;
        s.velRotY = 0;
      }
      onDragStateChange?.(false);
      gl.domElement.style.cursor = s.hovered ? 'grab' : 'auto';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [camera, gl, size.width, size.height, onDragStateChange]);

  // Sculpted faceted obsidian diamond geometry (crisp jewel cut silhouette)
  const { diamondGeo, diamondEdges, latticeEdges, nodePositions } = useMemo(() => {
    const base = new THREE.OctahedronGeometry(1.18, 1);
    const pos = base.attributes.position;
    const v = new THREE.Vector3();

    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const n = v.clone().normalize();
      // Architectural diamond cut: tapered crown, sharp girdle, elongated pavilion
      const girdleBoost = 1.0 + 0.1 * (1 - Math.abs(n.y));
      const facetSculpt =
        1.0 +
        0.06 * Math.sin(n.y * 3.2 + n.x * 2.0) +
        0.04 * Math.cos(n.z * 2.8 - n.x * 1.8);
      v.x *= 0.88 * girdleBoost * facetSculpt;
      v.z *= 0.88 * girdleBoost * facetSculpt;
      v.y *= v.y > 0 ? 1.08 : 1.28;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    base.computeVertexNormals();

    const coreEdges = new THREE.EdgesGeometry(base, 10);

    // Compact outer geodesic lattice hugging closer around the diamond facets
    const outer = new THREE.IcosahedronGeometry(1.38, 1);
    const edges = new THREE.EdgesGeometry(outer, 12);

    const unique = [];
    const seen = new Set();
    const oPos = outer.attributes.position;
    for (let i = 0; i < oPos.count; i++) {
      const x = oPos.getX(i);
      const y = oPos.getY(i);
      const z = oPos.getZ(i);
      const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push([x, y, z]);
      }
    }

    const picked = unique.filter((_, idx) => idx % 2 === 0).slice(0, 16);
    outer.dispose();

    return {
      diamondGeo: base,
      diamondEdges: coreEdges,
      latticeEdges: edges,
      nodePositions: picked,
    };
  }, []);

  const handlePointerOver = (e) => {
    e.stopPropagation();
    stateRef.current.hovered = true;
    onHoverChange?.(true);
    if (!stateRef.current.dragging) {
      gl.domElement.style.cursor = 'grab';
    }
  };

  const handlePointerOut = () => {
    stateRef.current.hovered = false;
    onHoverChange?.(false);
    if (!stateRef.current.dragging) {
      gl.domElement.style.cursor = 'auto';
    }
  };

  const handlePointerDown = (e) => {
    e.stopPropagation();
    const s = stateRef.current;
    const isRightClick = e.button === 2 || e.shiftKey;
    s.dragging = true;
    s.dragMode = isRightClick ? 'rotate' : mode;
    s.lastPointer.x = e.clientX;
    s.lastPointer.y = e.clientY;
    s.lastMoveTime = 0;
    // Immediately arrest any prior momentum so a plain click causes ZERO sudden spin
    s.velRotX = 0;
    s.velRotY = 0;

    if (s.dragMode === 'move') {
      const hitWorld = clientToWorldOnZ0(e.clientX, e.clientY);
      s.dragOffset.copy(s.targetPos).sub(hitWorld);
    }

    onSelectChange?.(true);
    onDragStateChange?.(true);
    gl.domElement.style.cursor = 'grabbing';
  };

  const handleDoubleClick = (e) => {
    e.stopPropagation();
    const s = stateRef.current;
    if (rootRef.current) {
      rootRef.current.rotation.y = normalizeAngle(rootRef.current.rotation.y);
      rootRef.current.rotation.x = normalizeAngle(rootRef.current.rotation.x);
    }
    s.targetPos.set(0, 0.04, 0);
    s.userRotX = 0.18;
    s.userRotY = 0;
    s.velRotX = 0;
    s.velRotY = 0;
  };

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = pointerRef.current?.x ?? 0;
    const py = pointerRef.current?.y ?? 0;
    const sp = scrollProgressRef.current ?? 0;
    const s = stateRef.current;

    // Continuous idle drift + silky damped throw momentum (NO discontinuous t * speed jumps on click!)
    if (!s.dragging) {
      s.userRotY += dt * 0.16 + s.velRotY;
      s.userRotX = THREE.MathUtils.clamp(s.userRotX + s.velRotX, -Math.PI * 0.85, Math.PI * 0.85);
      const friction = Math.exp(-5.5 * dt);
      s.velRotX *= friction;
      s.velRotY *= friction;
      if (Math.abs(s.velRotX) < 0.0001) s.velRotX = 0;
      if (Math.abs(s.velRotY) < 0.0001) s.velRotY = 0;
    }

    if (rootRef.current) {
      // Gently blend pointer tilt to 0 while dragging so pointerdown/up has zero snap
      const tiltDamp = 1 - Math.exp(-6.0 * dt);
      s.smoothTiltY = THREE.MathUtils.lerp(s.smoothTiltY, s.dragging ? 0 : px * 0.28, tiltDamp);
      s.smoothTiltX = THREE.MathUtils.lerp(s.smoothTiltX, s.dragging ? 0 : py * 0.2, tiltDamp);

      const desiredRotY = s.userRotY + s.smoothTiltY + sp * 0.9;
      const desiredRotX = s.userRotX + s.smoothTiltX - sp * 0.25;

      const posDamp = 1 - Math.exp(-(s.dragging ? 16 : 6.5) * dt);
      const rotDamp = 1 - Math.exp(-(s.dragging ? 14 : 5.0) * dt);

      const floatY = s.dragging ? 0 : Math.sin(t * 0.85) * 0.07;
      s.currentPos.x = THREE.MathUtils.lerp(s.currentPos.x, s.targetPos.x, posDamp);
      s.currentPos.y = THREE.MathUtils.lerp(s.currentPos.y, s.targetPos.y + floatY - sp * 0.32, posDamp);

      rootRef.current.position.set(s.currentPos.x, s.currentPos.y, 0);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, desiredRotY, rotDamp);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, desiredRotX, rotDamp);

      const targetScale = s.dragging ? 1.04 : s.hovered || selected ? 1.025 : 1.0;
      const sc = THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, 1 - Math.exp(-8 * dt));
      rootRef.current.scale.setScalar(sc);
    }

    if (latticeRef.current) {
      latticeRef.current.rotation.y = -t * 0.06;
      latticeRef.current.rotation.z = Math.sin(t * 0.25) * 0.07;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.09;
    }

    if (selectRingRef.current) {
      selectRingRef.current.rotation.z = -t * 0.14;
      const targetOp = selected || s.hovered ? 0.85 : 0.0;
      selectRingRef.current.material.opacity = THREE.MathUtils.lerp(
        selectRingRef.current.material.opacity,
        targetOp,
        1 - Math.exp(-8 * dt)
      );
    }

    const camDamp = 1 - Math.exp(-4.0 * dt);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, baseCameraZ + sp * 1.2, camDamp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.06 - sp * 0.42, camDamp);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, s.dragging ? 0 : px * 0.14, camDamp);
    camera.lookAt(0, -0.02 - sp * 0.14, 0);

    // Subtle glass clarity boost while actively dragging over text
    if (diamondMatRef.current) {
      const targetOpacity = s.dragging ? 0.24 : selected ? 0.30 : 0.34;
      diamondMatRef.current.opacity = THREE.MathUtils.lerp(
        diamondMatRef.current.opacity,
        targetOpacity,
        1 - Math.exp(-10 * dt)
      );
    }
  });

  const isHighlighted = selected || stateRef.current.hovered;
  const noRaycast = () => null;

  return (
    <group ref={rootRef} position={[0, 0.04, 0]}>
      {/* Pointer hitbox restricted strictly to the diamond crystal itself */}
      <mesh
        geometry={diamondGeo}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onPointerDown={handlePointerDown}
        onDoubleClick={handleDoubleClick}
      >
        <meshPhysicalMaterial
          ref={diamondMatRef}
          color={selected ? '#382918' : '#241C14'}
          emissive="#FFB347"
          emissiveIntensity={selected ? 0.12 : 0.06}
          metalness={0.18}
          roughness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.08}
          reflectivity={1.0}
          transparent
          opacity={0.34}
          depthWrite={false}
          flatShading
          envMapIntensity={2.2}
        />
      </mesh>

      {/* Crisp warm-amber faceted diamond ridges */}
      <lineSegments geometry={diamondEdges} scale={1.004} raycast={noRaycast}>
        <lineBasicMaterial
          color="#FFB347"
          transparent
          opacity={selected ? 0.82 : 0.56}
        />
      </lineSegments>

      {/* Compact outer data-node geodesic lattice (non-blocking raycast) */}
      <group ref={latticeRef}>
        <lineSegments geometry={latticeEdges} raycast={noRaycast}>
          <lineBasicMaterial
            color="#EDEAE3"
            transparent
            opacity={isHighlighted ? 0.24 : 0.16}
          />
        </lineSegments>

        {nodePositions.map((coords, i) => {
          const isAmber = i % 3 === 0;
          return (
            <mesh key={i} position={coords} raycast={noRaycast}>
              <sphereGeometry args={[isAmber ? 0.04 : 0.024, 12, 12]} />
              <meshStandardMaterial
                color={isAmber ? '#FFB347' : '#EDEAE3'}
                emissive={isAmber ? '#FFB347' : '#EDEAE3'}
                emissiveIntensity={isAmber ? (selected ? 2.4 : 1.9) : 0.55}
                roughness={0.25}
              />
            </mesh>
          );
        })}
      </group>

      {/* Tighter brass-amber orbital ring */}
      <mesh ref={ringRef} rotation={[Math.PI * 0.36, 0.28, 0]} raycast={noRaycast}>
        <torusGeometry args={[1.54, 0.007, 12, 128]} />
        <meshStandardMaterial
          color="#FFB347"
          emissive="#FFB347"
          emissiveIntensity={selected ? 1.15 : 0.72}
          metalness={0.9}
          roughness={0.2}
          transparent
          opacity={0.68}
        />
      </mesh>

      {/* Compact selection indicator ring tightly framing the diamond */}
      <mesh ref={selectRingRef} rotation={[Math.PI * 0.5, 0, 0]} raycast={noRaycast}>
        <torusGeometry args={[1.36, 0.009, 12, 96]} />
        <meshBasicMaterial color="#FFB347" transparent opacity={0} />
      </mesh>
    </group>
  );
}
