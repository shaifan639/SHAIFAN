import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Maximize2, Minimize2, RotateCcw, Sparkles } from 'lucide-react';
import { CAPABILITIES, CapabilityItem } from '../data/resumeData';
import {
  createAntigravityFieldParticles,
  createCentralGyroCore,
  createContactShadowDisc,
  createFloatingMonolith,
  FloatingMonolith,
} from '../three/antigravityBuilders';

export type GravityMode = 'zero-g' | 'showcase-arc';

interface AntigravityStageProps {
  selectedId: string | null;
  onSelectCapability: (item: CapabilityItem) => void;
}

// Reusable scratch math objects allocated once outside animation loop (Zero GC)
const _targetPos = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();
const _dummy = new THREE.Object3D();
const _camGoal = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function AntigravityStage({
  selectedId,
  onSelectCapability,
}: AntigravityStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [gravityMode, setGravityMode] = useState<GravityMode>('zero-g');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  // Refs synced to Three.js loop so UI state changes never re-initialize WebGL
  const modeRef = useRef<GravityMode>(gravityMode);
  const selectedIdRef = useRef<string | null>(selectedId);
  const onSelectRef = useRef(onSelectCapability);
  const pulseTriggerRef = useRef<(() => void) | null>(null);
  const resetCameraRef = useRef<(() => void) | null>(null);

  modeRef.current = gravityMode;
  selectedIdRef.current = selectedId;
  onSelectRef.current = onSelectCapability;

  const activeCapability =
    CAPABILITIES.find((c) => c.id === selectedId) ?? CAPABILITIES[0];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglUnsupported(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const initialWidth = Math.max(container.clientWidth, 320);
    const initialHeight = Math.max(container.clientHeight, 360);
    renderer.setSize(initialWidth, initialHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.outline = 'none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070a12);
    scene.fog = new THREE.FogExp2(0x070a12, 0.048);

    // Procedural Studio Reflection Environment (mandatory across GPU & SoftwareGL)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      42,
      initialWidth / initialHeight,
      0.1,
      60
    );
    const defaultCameraPos = new THREE.Vector3(0, 0.55, 8.2);
    camera.position.copy(defaultCameraPos);

    // 3-Point Warm/Cool Studio Rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.2);
    keyLight.position.set(5.5, 7.5, 6.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -6;
      keyLight.shadow.camera.right = 6;
      keyLight.shadow.camera.top = 6;
      keyLight.shadow.camera.bottom = -6;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 1.45);
    rimLight.position.set(-6.5, 2.5, -5.0);
    scene.add(rimLight);

    // Contact shadow grounding plane beneath the chamber
    const contactShadow = createContactShadowDisc();
    scene.add(contactShadow);

    // Subtle concentric orbital reference rings on lower plane (non-z-fighting)
    const floorRingGeo = new THREE.RingGeometry(3.05, 3.09, 96);
    const floorRingMat = new THREE.MeshBasicMaterial({
      color: 0x1e3a8a,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const floorRing = new THREE.Mesh(floorRingGeo, floorRingMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = -2.42;
    scene.add(floorRing);

    // Central Composite Gyroscopic Antigravity Core
    const gyroCore = createCentralGyroCore(isSoftwareGl);
    scene.add(gyroCore.group);

    // 6 Composite Floating Skill Monoliths
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const monoliths: FloatingMonolith[] = CAPABILITIES.map((cap, idx) =>
      createFloatingMonolith(cap, idx, CAPABILITIES.length, maxAnisotropy, isSoftwareGl)
    );
    const hitProxies: THREE.Object3D[] = [];
    monoliths.forEach((m) => {
      scene.add(m.group);
      hitProxies.push(m.hitProxy);
    });

    // Instanced Zero-Gravity Dust Field
    const particleField = createAntigravityFieldParticles(84);
    scene.add(particleField.instanced);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 5.2;
    controls.maxDistance = 12.5;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.72;
    controls.target.set(0, 0, 0);

    let cameraTransitionActive = false;
    controls.addEventListener('start', () => {
      cameraTransitionActive = false;
    });

    // Raycaster strictly targeting layer 1 hit proxy boxes
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let hoveredId: string | null = null;
    let pointerParallaxX = 0;
    let pointerParallaxY = 0;
    let lastRaycastMs = 0;
    let pointerDownX = 0;
    let pointerDownY = 0;

    const updateMouseCoords = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerParallaxX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerParallaxY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      const now = performance.now();
      if (now - lastRaycastMs < 55) return;
      lastRaycastMs = now;

      updateMouseCoords(e.clientX, e.clientY);
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);

      if (hits.length > 0) {
        const hitId = hits[0].object.userData.capabilityId as string;
        hoveredId = hitId;
        renderer.domElement.style.cursor = 'pointer';
      } else {
        hoveredId = null;
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const handlePointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      if (moved > 8) return; // Ignore orbit drags

      updateMouseCoords(e.clientX, e.clientY);
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.capabilityId as string;
        const found = CAPABILITIES.find((c) => c.id === hitId);
        if (found) {
          onSelectRef.current(found);
          // Give the clicked monolith a subtle tactile zero-g nudge
          const monolith = monoliths.find((m) => m.id === hitId);
          if (monolith) {
            monolith.velocity.y += 0.85;
            monolith.angularVelocity.y += 0.9;
          }
        }
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    // WebGL Context Lost / Restored listeners
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Expose Antigravity Pulse & Camera Reset actions
    pulseTriggerRef.current = () => {
      monoliths.forEach((m, idx) => {
        const dirAngle = (idx / monoliths.length) * Math.PI * 2 + Math.random() * 0.4;
        m.velocity.set(
          Math.cos(dirAngle) * (2.6 + Math.random() * 1.4),
          (Math.random() - 0.35) * 3.1,
          Math.sin(dirAngle) * (2.2 + Math.random() * 1.2)
        );
        m.angularVelocity.set(
          (Math.random() - 0.5) * 3.2,
          (Math.random() - 0.5) * 3.6,
          (Math.random() - 0.5) * 1.8
        );
      });
    };

    resetCameraRef.current = () => {
      _camGoal.copy(defaultCameraPos);
      cameraTransitionActive = true;
    };

    // Pre-warm shaders once on hardware GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // ResizeObserver deferred to rAF with dimension memoization to avoid ResizeObserver loop errors
    let resizeRafId = 0;
    let lastWidth = Math.round(initialWidth);
    let lastHeight = Math.round(initialHeight);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.round(Math.max(entry.contentRect.width, 280));
      const h = Math.round(Math.max(entry.contentRect.height, 300));
      if (w === lastWidth && h === lastHeight) return;
      lastWidth = w;
      lastHeight = h;

      cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        if (disposed) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      });
    });
    resizeObserver.observe(container);

    // Animation loop with software WebGL fenceSync pacing
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const motionScale = prefersReducedMotion ? 0.15 : 1.0;
      elapsed += dt * motionScale;

      // Gyroscopic Antigravity Core rotation + weightless hover
      gyroCore.group.position.y = Math.sin(elapsed * 1.15) * 0.16;
      gyroCore.outerRing.rotation.z = elapsed * 0.35;
      gyroCore.outerRing.rotation.x = Math.sin(elapsed * 0.4) * 0.35;
      gyroCore.middleRing.rotation.y = -elapsed * 0.55;
      gyroCore.middleRing.rotation.x = Math.PI / 3 + Math.cos(elapsed * 0.5) * 0.25;
      gyroCore.innerRing.rotation.x = elapsed * 0.85;
      gyroCore.innerRing.rotation.y = elapsed * 0.45;
      gyroCore.coreFacet.rotation.y = -elapsed * 0.6;
      gyroCore.coreFacet.rotation.z = elapsed * 0.3;

      const isArc = modeRef.current === 'showcase-arc';
      const activeId = selectedIdRef.current;

      // Update floating monoliths with spring-damped zero-gravity physics
      for (let i = 0; i < monoliths.length; i++) {
        const m = monoliths[i];
        const isSelected = m.id === activeId;
        const isHovered = m.id === hoveredId;

        if (isArc) {
          _targetPos.copy(m.homeArc);
          _targetPos.y += Math.sin(elapsed * 1.2 + m.phase) * 0.07;
          if (isSelected) {
            _targetPos.z += 0.45;
          }
        } else {
          const orbitSpeed = 0.14;
          const theta = m.orbitAngle + elapsed * orbitSpeed;
          _targetPos.set(
            Math.cos(theta) * m.orbitRadius + pointerParallaxX * 0.25,
            m.baseY + Math.sin(elapsed * 1.1 + m.phase) * 0.22 - pointerParallaxY * 0.18,
            Math.sin(theta) * (m.orbitRadius * 0.72)
          );
          if (isSelected) {
            _targetPos.multiplyScalar(1.08);
          }
        }

        // Integrate impulse velocity with smooth magnetic restoring damping
        if (m.velocity.lengthSq() > 0.0001) {
          m.group.position.addScaledVector(m.velocity, dt);
          const drag = Math.exp(-3.4 * dt);
          m.velocity.multiplyScalar(drag);
        }

        const followRate = isArc ? 5.2 : 3.4;
        m.group.position.x = THREE.MathUtils.damp(
          m.group.position.x,
          _targetPos.x,
          followRate,
          dt
        );
        m.group.position.y = THREE.MathUtils.damp(
          m.group.position.y,
          _targetPos.y,
          followRate,
          dt
        );
        m.group.position.z = THREE.MathUtils.damp(
          m.group.position.z,
          _targetPos.z,
          followRate,
          dt
        );

        // Smoothly orient monoliths toward viewer with gentle zero-g sway
        if (m.angularVelocity.lengthSq() > 0.0002) {
          m.group.rotation.x += m.angularVelocity.x * dt;
          m.group.rotation.y += m.angularVelocity.y * dt;
          m.group.rotation.z += m.angularVelocity.z * dt;
          m.angularVelocity.multiplyScalar(Math.exp(-2.8 * dt));
        } else {
          _lookTarget.copy(camera.position);
          const targetYaw = Math.atan2(
            _lookTarget.x - m.group.position.x,
            _lookTarget.z - m.group.position.z
          );
          const gentlePitch = Math.sin(elapsed * 0.9 + m.phase) * 0.06;
          const gentleRoll = Math.cos(elapsed * 0.75 + m.phase) * 0.04;

          m.group.rotation.y = THREE.MathUtils.damp(
            m.group.rotation.y,
            targetYaw,
            4.5,
            dt
          );
          m.group.rotation.x = THREE.MathUtils.damp(
            m.group.rotation.x,
            gentlePitch,
            4.0,
            dt
          );
          m.group.rotation.z = THREE.MathUtils.damp(
            m.group.rotation.z,
            gentleRoll,
            4.0,
            dt
          );
        }

        // Hover / selection highlight scale and emissive feedback
        const targetScale = isSelected ? 1.09 : isHovered ? 1.05 : 1.0;
        const nextScale = THREE.MathUtils.damp(m.group.scale.x, targetScale, 8, dt);
        m.group.scale.setScalar(nextScale);

        const targetEmissive = isSelected ? 1.45 : isHovered ? 0.95 : 0.42;
        m.trimMat.emissiveIntensity = THREE.MathUtils.damp(
          m.trimMat.emissiveIntensity,
          targetEmissive,
          8,
          dt
        );
      }

      // Update instanced floating micro-particles
      const count = particleField.phases.length;
      for (let i = 0; i < count; i++) {
        const bx = particleField.basePositions[i * 3];
        const by = particleField.basePositions[i * 3 + 1];
        const bz = particleField.basePositions[i * 3 + 2];
        const ph = particleField.phases[i];
        const sc = particleField.scales[i];

        const angleShift = elapsed * 0.06;
        const cosA = Math.cos(angleShift);
        const sinA = Math.sin(angleShift);

        _dummy.position.set(
          bx * cosA - bz * sinA + pointerParallaxX * 0.14,
          by + Math.sin(elapsed * 0.8 + ph) * 0.25 - pointerParallaxY * 0.14,
          bx * sinA + bz * cosA
        );
        _dummy.rotation.set(elapsed * 0.4 + ph, elapsed * 0.5 + ph, 0);
        _dummy.scale.setScalar(sc);
        _dummy.updateMatrix();
        particleField.instanced.setMatrixAt(i, _dummy.matrix);
      }
      particleField.instanced.instanceMatrix.needsUpdate = true;

      // Smooth scripted camera reset if active
      if (cameraTransitionActive) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoal.x, 5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoal.y, 5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoal.z, 5, dt);
        if (camera.position.distanceTo(_camGoal) < 0.03) {
          cameraTransitionActive = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(resizeRafId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      envTarget.dispose();

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((mat) => {
              const std = mat as THREE.MeshStandardMaterial;
              std.map?.dispose();
              mat.dispose();
            });
          } else {
            const std = mesh.material as THREE.MeshStandardMaterial;
            std.map?.dispose();
            mesh.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Keyboard shortcut H to hide/show bottom control dock
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === 'h' &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        setDockCollapsed((prev) => !prev);
      }
      if (e.key === 'Escape' && isExpanded) {
        setIsExpanded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isExpanded]);

  const wrapperClasses = isExpanded
    ? 'fixed inset-0 z-50 bg-[#070A12] flex flex-col'
    : 'relative w-full h-full min-h-[400px] lg:min-h-[490px] rounded-2xl overflow-hidden border border-slate-800 bg-[#070A12]';

  return (
    <div className={wrapperClasses} aria-label="Interactive 3D Antigravity Skills Showcase">
      {/* Isolated WebGL canvas mount decoupled from flex flow */}
      <div ref={mountRef} className="absolute inset-0 overflow-hidden" />

      {/* Fallback when WebGL unavailable or lost */}
      {(webglUnsupported || contextLost) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[#070A12]">
          <p className="text-base font-medium text-slate-200">
            Interactive 3D view is paused on this device.
          </p>
          <p className="mt-2 text-sm text-slate-400 max-w-sm">
            Explore all 6 capabilities, Meta &amp; Google Ads strategy, and Vibe-Coded web projects below.
          </p>
        </div>
      )}

      {/* Minimal Top-Left Static Stage Caption (zero occlusion of center 3D model) */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-4 z-10">
        <div className="bg-[#0B0F1A]/90 border border-slate-800 rounded-lg px-3 py-1.5">
          <p className="text-xs font-medium text-slate-200 whitespace-nowrap">
            3D Antigravity Chamber · Drag to orbit · Click any plate
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="pointer-events-auto inline-flex items-center gap-1.5 bg-[#0B0F1A]/90 hover:bg-[#141B2D] border border-slate-800 text-slate-200 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
          aria-label={isExpanded ? 'Exit fullscreen 3D stage' : 'Expand 3D stage'}
        >
          {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          <span>{isExpanded ? 'Exit Fullscreen' : 'Fullscreen 3D'}</span>
        </button>
      </div>

      {/* Unified Collapsible Bottom Control Dock (NO backdrop-blur over WebGL) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-[calc(100%-24px)] max-w-[680px] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((prev) => !prev)}
          className="mb-1.5 inline-flex items-center gap-1.5 bg-[#0B0F1A]/95 hover:bg-[#141B2D] border border-slate-800 text-slate-300 text-xs font-medium px-3 py-1 rounded-md transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Show Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full bg-[#0B0F1A]/95 border border-slate-800 rounded-xl p-3 flex flex-col gap-2.5 shadow-2xl">
            {/* Active Selected Capability Readout */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-800/80 pb-2">
              <div className="min-w-0">
                <p className="text-xs text-slate-400 truncate">
                  {activeCapability.index} · {activeCapability.categoryLabel} · {activeCapability.focusTag}
                </p>
                <p className="text-sm font-semibold text-white truncate">
                  {activeCapability.title}
                </p>
              </div>
              <a
                href="#capabilities"
                onClick={() => {
                  if (isExpanded) setIsExpanded(false);
                }}
                className="text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors whitespace-nowrap shrink-0"
              >
                View details
              </a>
            </div>

            {/* Single-line Control Row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className="inline-flex items-center p-1 bg-[#06080D] border border-slate-800 rounded-lg"
                role="group"
                aria-label="Antigravity layout mode"
              >
                <button
                  type="button"
                  onClick={() => setGravityMode('zero-g')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    gravityMode === 'zero-g'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Zero-G Orbit
                </button>
                <button
                  type="button"
                  onClick={() => setGravityMode('showcase-arc')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    gravityMode === 'showcase-arc'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Align Grid
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => pulseTriggerRef.current?.()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#141B2D] hover:bg-[#1E293B] border border-slate-700 text-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#60A5FA]" />
                  <span>Antigravity Pulse</span>
                </button>
                <button
                  type="button"
                  onClick={() => resetCameraRef.current?.()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#141B2D] hover:bg-[#1E293B] border border-slate-700 text-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                  aria-label="Reset 3D camera"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset View</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
