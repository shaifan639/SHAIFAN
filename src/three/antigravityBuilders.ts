import * as THREE from 'three';
import { CapabilityItem } from '../data/resumeData';

export interface FloatingMonolith {
  id: string;
  capability: CapabilityItem;
  group: THREE.Group;
  hitProxy: THREE.Mesh;
  trimMat: THREE.MeshStandardMaterial;
  screenMat: THREE.MeshStandardMaterial;
  homeZeroG: THREE.Vector3;
  homeArc: THREE.Vector3;
  velocity: THREE.Vector3;
  angularVelocity: THREE.Vector3;
  phase: number;
  orbitRadius: number;
  orbitAngle: number;
  baseY: number;
}

export interface GyroCoreRig {
  group: THREE.Group;
  outerRing: THREE.Mesh;
  middleRing: THREE.Mesh;
  innerRing: THREE.Mesh;
  coreFacet: THREE.Mesh;
}

export function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
      lineCount += 1;
      if (lineCount >= maxLines - 1) {
        break;
      }
    } else {
      line = testLine;
    }
  }
  if (line && lineCount < maxLines) {
    ctx.fillText(line, x, currentY);
  }
}

export function createCapabilityPlateTexture(
  capability: CapabilityItem,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep architectural obsidian gradient background
    const grad = ctx.createLinearGradient(0, 0, 512, 320);
    grad.addColorStop(0, '#0C111D');
    grad.addColorStop(1, '#111827');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 320);

    // Subtle micro-grid lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 32; x < 512; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 320);
      ctx.stroke();
    }
    for (let y = 32; y < 320; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Top accent bar
    ctx.fillStyle = capability.accentHex;
    ctx.fillRect(36, 36, 56, 5);

    // Editorial index + category
    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText(`${capability.index}  ·  ${capability.categoryLabel}`, 36, 82);

    // Capability Title
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '700 32px "Outfit", sans-serif';
    drawWrappedText(ctx, capability.title, 36, 134, 440, 40, 2);

    // Focus subtitle
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    drawWrappedText(ctx, capability.focusTag, 36, 224, 440, 28, 1);

    // Bottom architectural rule
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
    ctx.beginPath();
    ctx.moveTo(36, 258);
    ctx.lineTo(476, 258);
    ctx.stroke();

    // Footer micro hint
    ctx.fillStyle = capability.accentHex;
    ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Click to inspect capability', 36, 290);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createCentralGyroCore(isSoftwareGl: boolean): GyroCoreRig {
  const group = new THREE.Group();

  const titaniumMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e293b,
    metalness: 0.92,
    roughness: 0.22,
    anisotropy: 0.75,
    clearcoat: 0.4,
  });

  const cobaltTrimMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    metalness: 0.6,
    roughness: 0.2,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.85,
  });

  const satinSteelMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.85,
    roughness: 0.34,
  });

  const crystalCoreMat = new THREE.MeshPhysicalMaterial({
    color: 0x60a5fa,
    metalness: 0.15,
    roughness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.86,
    transparent: true,
    opacity: isSoftwareGl ? 0.55 : 1,
    ior: 1.65,
    thickness: 1.2,
    clearcoat: 1.0,
    attenuationColor: new THREE.Color(0x2563eb),
  });

  // Outer machined gimbal ring (Part 1)
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.045, 20, 96), titaniumMat);
  outerRing.castShadow = !isSoftwareGl;
  group.add(outerRing);

  // Outer ring machined nodes (4 accent lugs - Parts 2-5)
  const lugGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const lug = new THREE.Mesh(lugGeo, cobaltTrimMat);
    lug.position.set(Math.cos(angle) * 1.48, Math.sin(angle) * 1.48, 0);
    outerRing.add(lug);
  }

  // Middle counter-rotating ring (Part 6)
  const middleRing = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.032, 16, 84), satinSteelMat);
  middleRing.rotation.x = Math.PI / 3;
  group.add(middleRing);

  // Inner luminous stabilizer ring (Part 7)
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.022, 16, 64), cobaltTrimMat);
  innerRing.rotation.y = Math.PI / 4;
  group.add(innerRing);

  // Faceted central zero-gravity core (Part 8)
  const coreFacet = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 0), crystalCoreMat);
  coreFacet.renderOrder = 2;
  group.add(coreFacet);

  // Inner metallic spine inside crystal (Part 9)
  const innerSpine = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), titaniumMat);
  coreFacet.add(innerSpine);

  return { group, outerRing, middleRing, innerRing, coreFacet };
}

export function createFloatingMonolith(
  capability: CapabilityItem,
  index: number,
  total: number,
  maxAnisotropy: number,
  isSoftwareGl: boolean
): FloatingMonolith {
  const group = new THREE.Group();

  const cardWidth = 1.92;
  const cardHeight = 1.2;
  const cardDepth = 0.09;

  // Part 1: Beveled extruded anodized aluminum chassis
  const chassisShape = createRoundedRectShape(cardWidth, cardHeight, 0.12);
  const chassisGeo = new THREE.ExtrudeGeometry(chassisShape, {
    depth: cardDepth,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  chassisGeo.center();

  const chassisMat = new THREE.MeshPhysicalMaterial({
    color: 0x111827,
    metalness: 0.88,
    roughness: 0.26,
    clearcoat: 0.35,
  });
  const chassisMesh = new THREE.Mesh(chassisGeo, chassisMat);
  chassisMesh.castShadow = !isSoftwareGl;
  chassisMesh.receiveShadow = !isSoftwareGl;
  group.add(chassisMesh);

  // Part 2: Matte rear structural backplate (varied roughness delta >= 0.35)
  const backplateGeo = new THREE.BoxGeometry(cardWidth - 0.18, cardHeight - 0.18, 0.03);
  const backplateMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.3,
    roughness: 0.72,
  });
  const backplate = new THREE.Mesh(backplateGeo, backplateMat);
  backplate.position.z = -cardDepth * 0.52;
  group.add(backplate);

  // Part 3: Procedural high-res front display plate
  const plateTexture = createCapabilityPlateTexture(capability, maxAnisotropy);
  const screenMat = new THREE.MeshStandardMaterial({
    map: plateTexture,
    roughness: 0.22,
    metalness: 0.12,
    emissive: new THREE.Color(0x0b1120),
    emissiveIntensity: 0.25,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const screenGeo = new THREE.PlaneGeometry(cardWidth - 0.12, cardHeight - 0.12);
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.z = cardDepth * 0.5 + 0.032;
  group.add(screenMesh);

  // Part 4 & 5: Machined top & bottom metallic edge trim rails
  const accentColor = new THREE.Color(capability.accentHex);
  const trimMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    metalness: 0.65,
    roughness: 0.2,
    emissive: accentColor,
    emissiveIntensity: 0.55,
  });

  const railGeo = new THREE.BoxGeometry(cardWidth * 0.58, 0.026, 0.04);
  const topRail = new THREE.Mesh(railGeo, trimMat);
  topRail.position.set(0, cardHeight * 0.5 + 0.028, 0.01);
  group.add(topRail);

  const bottomRail = new THREE.Mesh(railGeo, trimMat);
  bottomRail.position.set(0, -cardHeight * 0.5 - 0.028, 0.01);
  group.add(bottomRail);

  // Part 6: Side brushed stabilizer struts
  const strutGeo = new THREE.CylinderGeometry(0.018, 0.018, cardHeight * 0.65, 10);
  const strutMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.9,
    roughness: 0.2,
  });
  const leftStrut = new THREE.Mesh(strutGeo, strutMat);
  leftStrut.position.set(-cardWidth * 0.5 - 0.035, 0, 0);
  group.add(leftStrut);

  const rightStrut = new THREE.Mesh(strutGeo, strutMat);
  rightStrut.position.set(cardWidth * 0.5 + 0.035, 0, 0);
  group.add(rightStrut);

  // Invisible collision proxy box on raycast layer 1 for high-performance hit detection
  const hitProxy = new THREE.Mesh(
    new THREE.BoxGeometry(cardWidth + 0.15, cardHeight + 0.15, 0.25),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitProxy.layers.set(1);
  hitProxy.userData.capabilityId = capability.id;
  group.add(hitProxy);

  // Calculate Zero-G spatial orbital home position (two balanced vertical strata)
  const angle = (index / total) * Math.PI * 2 + 0.35;
  const orbitRadius = 3.15;
  const baseY = index % 2 === 0 ? 0.92 : -0.88;
  const homeZeroG = new THREE.Vector3(
    Math.cos(angle) * orbitRadius,
    baseY,
    Math.sin(angle) * (orbitRadius * 0.72)
  );

  // Calculate sleek showcase Arc formation (2 rows x 3 columns gently curved toward viewer)
  const col = index % 3;
  const row = Math.floor(index / 3);
  const arcX = (col - 1) * 2.28;
  const arcY = row === 0 ? 0.85 : -0.85;
  const arcZ = col === 1 ? 1.55 : 0.85;
  const homeArc = new THREE.Vector3(arcX, arcY, arcZ);

  group.position.copy(homeZeroG);

  return {
    id: capability.id,
    capability,
    group,
    hitProxy,
    trimMat,
    screenMat,
    homeZeroG,
    homeArc,
    velocity: new THREE.Vector3(),
    angularVelocity: new THREE.Vector3(),
    phase: index * 1.17,
    orbitRadius,
    orbitAngle: angle,
    baseY,
  };
}

export function createAntigravityFieldParticles(count: number) {
  const geo = new THREE.OctahedronGeometry(0.035, 0);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x93c5fd,
    metalness: 0.75,
    roughness: 0.2,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.4,
  });

  const instanced = new THREE.InstancedMesh(geo, mat, count);
  instanced.frustumCulled = false;

  const basePositions = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const scales = new Float32Array(count);

  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const r = 2.0 + Math.random() * 5.2;
    const theta = Math.random() * Math.PI * 2;
    const y = (Math.random() - 0.5) * 4.8;

    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;

    basePositions[i * 3] = x;
    basePositions[i * 3 + 1] = y;
    basePositions[i * 3 + 2] = z;
    phases[i] = Math.random() * Math.PI * 2;
    scales[i] = 0.65 + Math.random() * 1.1;

    dummy.position.set(x, y, z);
    dummy.scale.setScalar(scales[i]);
    dummy.updateMatrix();
    instanced.setMatrixAt(i, dummy.matrix);

    tint.setHSL(0.58 + (Math.random() - 0.5) * 0.08, 0.7, 0.55 + Math.random() * 0.25);
    instanced.setColorAt(i, tint);
  }

  instanced.instanceMatrix.needsUpdate = true;
  if (instanced.instanceColor) {
    instanced.instanceColor.needsUpdate = true;
  }
  instanced.computeBoundingSphere();

  return { instanced, basePositions, phases, scales };
}

export function createContactShadowDisc(): THREE.Mesh {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0, 'rgba(37, 99, 235, 0.22)');
    grad.addColorStop(0.45, 'rgba(15, 23, 42, 0.35)');
    grad.addColorStop(1, 'rgba(6, 8, 13, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    opacity: 0.65,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(11, 11), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = -2.45;
  return mesh;
}
