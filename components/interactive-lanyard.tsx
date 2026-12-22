"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { Physics, RigidBody, useRopeJoint, type RapierRigidBody } from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import QRCode from "qrcode";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { BufferGeometry, CanvasTexture, DoubleSide, Float32BufferAttribute, MeshBasicMaterial, Quaternion, RepeatWrapping, Vector2, Vector3 } from "three";

type Props = { image: string; name: string; role: string; qrContent: string };
const cardWidth = 1.55;
const cardHeight = 2.1;

function createFrontTexture(imageUrl: string, name: string, role: string, onPaint: () => void) {
  const canvas = document.createElement("canvas"); canvas.width = 640; canvas.height = 860;
  const ctx = canvas.getContext("2d")!;
  const paint = (photo?: HTMLImageElement) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 860); gradient.addColorStop(0, "#172a49"); gradient.addColorStop(1, "#07101f"); ctx.fillStyle = gradient; ctx.fillRect(0, 0, 640, 860);
    if (photo) { const scale = Math.max(640 / photo.width, 860 / photo.height); const w = photo.width * scale, h = photo.height * scale; ctx.drawImage(photo, (640 - w) / 2, (860 - h) / 2, w, h); }
    const shade = ctx.createLinearGradient(0, 360, 0, 860); shade.addColorStop(0, "transparent"); shade.addColorStop(1, "rgba(3,9,20,.96)"); ctx.fillStyle = shade; ctx.fillRect(0, 0, 640, 860);
    const badgeText = "LEO • PORTFOLIO";
    ctx.font = "700 20px Arial"; ctx.letterSpacing = "2px";
    const badgeWidth = ctx.measureText(badgeText).width + 36;
    const badgeHeight = 58; const badgeX = (640 - badgeWidth) / 2; const badgeY = 32;
    ctx.fillStyle = "rgba(7,18,35,.7)"; ctx.beginPath(); ctx.roundRect(badgeX + 1, badgeY + 1, badgeWidth - 2, badgeHeight - 2, (badgeHeight - 2) / 2); ctx.fill();
    ctx.strokeStyle = "rgba(191,219,254,.72)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(badgeX + 1, badgeY + 1, badgeWidth - 2, badgeHeight - 2, (badgeHeight - 2) / 2); ctx.stroke();
    ctx.fillStyle = "#dbeafe"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(badgeText, 320, badgeY + badgeHeight / 2);
    ctx.textAlign = "start"; ctx.textBaseline = "alphabetic"; ctx.letterSpacing = "0px";
    ctx.fillStyle = "#fff"; ctx.font = "700 43px Arial";
    const words = name.split(" "); let line = "", y = 685;
    for (const word of words) { const test = line ? `${line} ${word}` : word; if (ctx.measureText(test).width > 560 && line) { ctx.fillText(line, 42, y); y += 52; line = word; } else line = test; }
    if (line) ctx.fillText(line, 42, y);
    ctx.fillStyle = "#93c5fd"; ctx.font = "600 23px Arial"; ctx.fillText(role, 44, 812); onPaint();
  };
  const photo = new Image(); photo.onload = () => paint(photo); photo.onerror = () => paint(); photo.src = imageUrl; paint();
  return canvas;
}

function createBackTexture(qrContent: string) {
  const canvas = document.createElement("canvas"); canvas.width = 640; canvas.height = 860;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createLinearGradient(0, 0, 640, 860); gradient.addColorStop(0, "#102443"); gradient.addColorStop(1, "#07101f"); ctx.fillStyle = gradient; ctx.fillRect(0, 0, 640, 860);
  ctx.fillStyle = "#eff6ff"; ctx.font = "700 39px Arial"; ctx.textAlign = "center"; ctx.fillText("Connect our sosmed", 320, 148);
  ctx.fillStyle = "#bfdbfe"; ctx.font = "500 27px Arial"; ctx.fillText("Scan here", 320, 195);
  const qr = QRCode.create(qrContent || "https://github.com/leonkinx", { errorCorrectionLevel: "M" });
  const quiet = 4, moduleSize = 380 / (qr.modules.size + quiet * 2), startX = (640 - moduleSize * qr.modules.size) / 2, startY = 258;
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.roundRect(startX - quiet * moduleSize, startY - quiet * moduleSize, (qr.modules.size + quiet * 2) * moduleSize, (qr.modules.size + quiet * 2) * moduleSize, 24); ctx.fill();
  ctx.fillStyle = "#07101f";
  for (let y = 0; y < qr.modules.size; y++) for (let x = 0; x < qr.modules.size; x++) if (qr.modules.get(y, x)) ctx.fillRect(startX + x * moduleSize, startY + y * moduleSize, moduleSize + .5, moduleSize + .5);
  ctx.fillStyle = "#93c5fd"; ctx.font = "500 20px Arial"; ctx.fillText("Instagram  ·  TikTok  ·  GitHub", 320, 760);
  return canvas;
}

function createRibbonTexture() {
  const canvas = document.createElement("canvas"); canvas.width = 1024; canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const base = ctx.createLinearGradient(0, 0, 0, 256); base.addColorStop(0, "#122d61"); base.addColorStop(.5, "#071b42"); base.addColorStop(1, "#102958");
  ctx.fillStyle = base; ctx.fillRect(0, 0, 1024, 256);
  ctx.fillStyle = "rgba(119,177,255,.25)"; ctx.fillRect(0, 8, 1024, 5); ctx.fillRect(0, 243, 1024, 5);
  ctx.font = "700 62px Arial"; ctx.letterSpacing = "3px"; ctx.fillStyle = "#c6ddff";
  for (let x = 8; x < 1024; x += 250) ctx.fillText("LEO PORTFOLIO", x, 171);
  const texture = new CanvasTexture(canvas); texture.colorSpace = "srgb"; texture.wrapS = RepeatWrapping; texture.wrapT = RepeatWrapping; texture.anisotropy = 8; texture.needsUpdate = true;
  return texture;
}

function DynamicRibbon({ cardRef }: { cardRef: React.RefObject<RapierRigidBody | null> }) {
  const { size } = useThree();
  const texture = useMemo(createRibbonTexture, []);
  const lineMaterial = useMemo(() => new MeshLineMaterial({ color: "#ffffff", map: texture, useMap: 1, lineWidth: .035, resolution: new Vector2(size.width, size.height), sizeAttenuation: 1 }), [size.height, size.width, texture]);
  const bandMaterial = useMemo(() => new MeshBasicMaterial({ map: texture, side: DoubleSide, toneMapped: false }), [texture]);
  const geometry = useMemo(() => new MeshLineGeometry(), []);
  const band = useMemo(() => {
    const geometry = new BufferGeometry(); const positions = new Float32Array(22 * 2 * 3), uvs = new Float32Array(22 * 2 * 2), indices: number[] = [];
    for (let i = 0; i < 22; i++) { const u = i / 21; uvs.set([u, 0, u, 1], i * 4); if (i < 21) indices.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    geometry.setAttribute("position", new Float32BufferAttribute(positions, 3)); geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2)); geometry.setIndex(indices); return geometry;
  }, []);
  const points = useMemo(() => Array.from({ length: 22 }, () => new Vector3()), []);
  useFrame(() => {
    const body = cardRef.current; if (!body) return;
    const { x, y, z } = body.translation(); const rotation = body.rotation();
    const top = new Vector3(0, cardHeight / 2, 0).applyQuaternion(new Quaternion(rotation.x, rotation.y, rotation.z, rotation.w)).add(new Vector3(x, y, z));
    const tip = new Vector3(top.x, top.y + .12, top.z + .04); const start = new Vector3(0, 2.45, .1);
    const control1 = new Vector3(x * .08, 2.02, .12); const control2 = new Vector3(tip.x * .82, tip.y + .28, .14);
    for (let i = 0; i < points.length; i++) { const t = i / (points.length - 1), u = 1 - t; points[i].set(u ** 3 * start.x + 3 * u ** 2 * t * control1.x + 3 * u * t ** 2 * control2.x + t ** 3 * tip.x, u ** 3 * start.y + 3 * u ** 2 * t * control1.y + 3 * u * t ** 2 * control2.y + t ** 3 * tip.y, u ** 3 * start.z + 3 * u ** 2 * t * control1.z + 3 * u * t ** 2 * control2.z + t ** 3 * tip.z); }
    geometry.setPoints(points);
    const position = band.getAttribute("position") as Float32BufferAttribute;
    for (let i = 0; i < points.length; i++) {
      const previous = points[Math.max(i - 1, 0)], next = points[Math.min(i + 1, points.length - 1)];
      const dx = next.x - previous.x, dy = next.y - previous.y, length = Math.hypot(dx, dy) || 1, halfWidth = .115;
      const offsetX = -dy / length * halfWidth, offsetY = dx / length * halfWidth, p = points[i];
      position.setXYZ(i * 2, p.x + offsetX, p.y + offsetY, p.z + .015); position.setXYZ(i * 2 + 1, p.x - offsetX, p.y - offsetY, p.z + .015);
    }
    position.needsUpdate = true; band.computeVertexNormals(); band.computeBoundingSphere();
  });
  return <group><mesh geometry={band} material={bandMaterial} frustumCulled={false}/><mesh geometry={geometry} material={lineMaterial} frustumCulled={false}/></group>;
}

function PhysicsLanyard({ front, back }: { front: CanvasTexture; back: CanvasTexture }) {
  const anchor = useRef<RapierRigidBody>(null!); const card = useRef<RapierRigidBody>(null!); const lastX = useRef(0);
  const swingTimer = useRef(0);
  useRopeJoint(anchor, card, [[0, 0, 0], [0, cardHeight / 2, 0], .72]);
  const materials = useMemo(() => ["#17243b", "#17243b", "#17243b", "#17243b"], []);
  useFrame((state, delta) => { if (!card.current) return; swingTimer.current += delta; if (swingTimer.current > 1.7) { card.current.applyImpulse({ x: Math.sin(state.clock.elapsedTime * 1.2) * .035 + .025, y: 0, z: 0 }, true); swingTimer.current = 0; } });
  function beginDrag(event: any) { event.stopPropagation(); event.target.setPointerCapture?.(event.pointerId); lastX.current = event.nativeEvent.clientX; }
  function moveCard(event: any) { const body = card.current; if (!body || !event.buttons) return; event.stopPropagation(); const deltaX = (event.nativeEvent.clientX - lastX.current) / 170; lastX.current = event.nativeEvent.clientX; const p = event.point; body.setTranslation({ x: Math.max(-1.05, Math.min(1.05, p.x)), y: Math.max(-1.15, Math.min(1.15, p.y)), z: .05 }, true); body.applyTorqueImpulse({ x: -event.nativeEvent.movementY * .0008, y: deltaX * .08, z: -deltaX * .05 }, true); }
  function flipCard(event: any) { event.stopPropagation(); const body = card.current; if (!body) return; body.applyTorqueImpulse({ x: 0, y: 1.5, z: 0 }, true); }
  return <>
    <RigidBody ref={anchor} type="fixed" position={[0, 2.3, 0]} colliders={false}><BallColliderStub/></RigidBody>
    <RigidBody ref={card} position={[0, .25, 0]} colliders="cuboid" restitution={.52} friction={.72} linearDamping={.48} angularDamping={1.7}>
      <group onPointerDown={beginDrag} onPointerMove={moveCard} onDoubleClick={flipCard}>
        <RoundedBox args={[cardWidth, cardHeight, .14]} radius={.13} smoothness={8} castShadow receiveShadow><meshPhysicalMaterial color="#183d78" metalness={.62} roughness={.27} clearcoat={.8}/></RoundedBox>
        <RoundedBox args={[cardWidth - .1, cardHeight - .1, .105]} radius={.105} smoothness={8} position={[0, 0, .01]}><meshPhysicalMaterial color="#0b1426" metalness={.36} roughness={.32}/></RoundedBox>
        <mesh position={[0, 0, .085]}><planeGeometry args={[cardWidth - .2, cardHeight - .2]}/><meshBasicMaterial map={front} toneMapped={false}/></mesh>
        <mesh position={[0, 0, -.085]} rotation={[0, Math.PI, 0]}><planeGeometry args={[cardWidth - .2, cardHeight - .2]}/><meshBasicMaterial map={back} toneMapped={false}/></mesh>
        <RoundedBox args={[.23, .065, .025]} radius={.032} smoothness={6} position={[0, cardHeight / 2 - .105, .095]}><meshStandardMaterial color="#020711" metalness={.15} roughness={.3}/></RoundedBox>
        <mesh position={[0, cardHeight / 2 + .015, .055]}><torusGeometry args={[.095, .024, 12, 32]}/><meshStandardMaterial color="#d3deeb" metalness={.92} roughness={.16}/></mesh>
        <RoundedBox args={[.13, .3, .06]} radius={.06} smoothness={8} position={[0, cardHeight / 2 + .22, 0]}><meshPhysicalMaterial color="#aab8ca" metalness={.95} roughness={.18} clearcoat={1}/></RoundedBox>
        <mesh position={[0, cardHeight / 2 + .4, .01]}><torusGeometry args={[.105, .025, 12, 32]}/><meshStandardMaterial color="#cbd5e1" metalness={.95} roughness={.15}/></mesh>
      </group>
    </RigidBody>
    <DynamicRibbon cardRef={card}/>
  </>;
}

function BallColliderStub() { return <mesh visible={false}><sphereGeometry args={[.04]}/><meshBasicMaterial/></mesh>; }

export default function InteractiveLanyard({ image, name, role, qrContent }: Props) {
  const [textures, setTextures] = useState<{ front: CanvasTexture; back: CanvasTexture } | null>(null);
  useEffect(() => {
    let front: CanvasTexture | undefined;
    const frontCanvas = createFrontTexture(image, name, role, () => { if (front) front.needsUpdate = true; }); const backCanvas = createBackTexture(qrContent);
    front = new CanvasTexture(frontCanvas); const back = new CanvasTexture(backCanvas);
    front.colorSpace = "srgb"; back.colorSpace = "srgb"; front.needsUpdate = true; back.needsUpdate = true; setTextures({ front, back });
    return () => { front?.dispose(); back.dispose(); };
  }, [image, name, role, qrContent]);
  return <div className="lanyard-stage lanyard-3d-stage" aria-label="ID card 3D interaktif. Seret untuk mengayunkan, klik dua kali untuk membalik.">
    <Canvas dpr={[1, 1.7]} camera={{ position: [0, 0, 6.2], fov: 37 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.2}/><directionalLight position={[3, 4, 5]} intensity={2.2}/><pointLight position={[-2, 0, 3]} intensity={1.1} color="#60a5fa"/>
      {textures && <Physics gravity={[0, -9.81, 0]} timeStep="vary">
        <Suspense fallback={null}><PhysicsLanyard front={textures.front} back={textures.back}/></Suspense>
      </Physics>}
    </Canvas>
  </div>;
}
