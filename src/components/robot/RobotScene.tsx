/* Byte (main robot) and Bit (drone).
 * A soft, satin-black robot: round helmet head with one curved glass visor, white glowing
 * face, glowing ear rings and chest ring, an egg-shaped body, smooth arms and glove hands
 * whose fingers curl per pose. ACCENT sets the colour of the lights. Loaded lazily. */
import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import type { Eyes, Pose } from '../../lib/robot'

const ACCENT = '#3d8bff' // the inner light colour (the reference used coral: '#ff7a66')
const C = {
  shell: '#25272e',
  visor: '#040507',
  face: '#eaf4ff',
  pink: '#ff6fae',
  gold: '#ffc94d',
}

/* the pointer, tracked across the whole window (the canvas itself ignores the mouse) */
const pointer = { x: 0, y: 0 }
if (typeof window !== 'undefined') {
  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
  })
}

const damp = THREE.MathUtils.damp

/* soft satin black: broad, gentle highlights rather than mirror gloss */
function Satin() {
  return <meshPhysicalMaterial color={C.shell} metalness={0.05} roughness={0.55} clearcoat={0.25} clearcoatRoughness={0.5} />
}
function Glow({ color = ACCENT, opacity = 1 }: { color?: string; opacity?: number }) {
  return <meshBasicMaterial color={color} toneMapped={false} transparent={opacity < 1} opacity={opacity} />
}

/* ---------- geometry built once ---------- */
const HEAD_R = 0.62
function useGeometry() {
  return useMemo(() => {
    // visor: a grid bent onto the head sphere, cut to a rounded rectangle by an alpha mask
    const w = 0.92
    const h = 0.6
    const visor = new THREE.PlaneGeometry(w, h, 48, 32)
    const pos = visor.attributes.position
    const R = HEAD_R + 0.012
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      pos.setZ(i, Math.sqrt(Math.max(0, R * R - x * x - y * y)))
    }
    visor.computeVertexNormals()
    const cv = document.createElement('canvas')
    cv.width = 512
    cv.height = 334
    const g = cv.getContext('2d')!
    g.fillStyle = '#000'
    g.fillRect(0, 0, cv.width, cv.height)
    g.fillStyle = '#fff'
    g.beginPath()
    g.roundRect(4, 4, cv.width - 8, cv.height - 8, 150)
    g.fill()
    const mask = new THREE.CanvasTexture(cv)

    // body: an egg, widest at the chest and tapering to a rounded base
    const profile = [
      [0.001, 0],
      [0.27, -0.015],
      [0.41, -0.09],
      [0.475, -0.25],
      [0.47, -0.43],
      [0.42, -0.64],
      [0.32, -0.83],
      [0.17, -0.96],
      [0.001, -1.0],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    const body = new THREE.LatheGeometry(new THREE.SplineCurve(profile).getPoints(60), 72)

    // eye shapes
    const heart = new THREE.Shape()
    for (let i = 0; i <= 48; i++) {
      const t = (i / 48) * Math.PI * 2
      const x = 16 * Math.sin(t) ** 3
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
      if (i === 0) heart.moveTo(x * 0.007, y * 0.007)
      else heart.lineTo(x * 0.007, y * 0.007)
    }
    const star = new THREE.Shape()
    for (let i = 0; i <= 10; i++) {
      const r = i % 2 ? 0.05 : 0.115
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2
      if (i === 0) star.moveTo(Math.cos(a) * r, Math.sin(a) * r)
      else star.lineTo(Math.cos(a) * r, Math.sin(a) * r)
    }
    const ex = { depth: 0.02, bevelEnabled: false }
    return {
      visor,
      mask,
      body,
      heart: new THREE.ExtrudeGeometry(heart, ex).center(),
      star: new THREE.ExtrudeGeometry(star, ex).center(),
    }
  }, [])
}
type Geo = ReturnType<typeof useGeometry>

function Eye({ kind, geo, blink }: { kind: Eyes; geo: Geo; blink: React.RefObject<THREE.Group | null> }) {
  if (kind === 'heart')
    return (
      <mesh geometry={geo.heart}>
        <Glow color={C.pink} />
      </mesh>
    )
  if (kind === 'star')
    return (
      <mesh geometry={geo.star}>
        <Glow color={C.gold} />
      </mesh>
    )
  if (kind === 'happy')
    return (
      <mesh position={[0, -0.025, 0]}>
        <torusGeometry args={[0.07, 0.021, 12, 32, Math.PI]} />
        <Glow color={C.face} />
      </mesh>
    )
  return (
    <group ref={blink}>
      <mesh>
        <capsuleGeometry args={[0.048, 0.07, 8, 20]} />
        <Glow color={C.face} />
      </mesh>
    </group>
  )
}

/* ---------- pose targets ----------
 * per arm: shoulder x/z, elbow x/z, finger curl (0 open, 1 fist), index curl (for pointing)
 * then head turn/tilt, gaze and bob speed */
type ArmT = { sx: number; sz: number; ex: number; ez: number; curl: number; index: number }
type Target = { r: ArmT; l: ArmT; hy: number; hz: number; gx: number; gy: number; bob: number }
const arm = (sx: number, sz: number, ex: number, ez: number, curl: number, index = curl): ArmT => ({ sx, sz, ex, ez, curl, index })
const POSES: Record<Pose, Target> = {
  wave: { r: arm(0, 1.35, 0, 1.45, 0.08), l: arm(0.1, -0.18, -0.35, 0, 0.55), hy: 0.15, hz: -0.06, gx: 0, gy: 0, bob: 1.6 },
  think: { r: arm(-0.55, -0.4, -2.1, 0, 0.85), l: arm(-0.35, 0.3, -1.4, 0, 0.6), hy: -0.15, hz: 0.12, gx: 0.04, gy: 0.05, bob: 1.1 },
  juggle: { r: arm(-0.35, -0.12, -1.15, 0, 0.3), l: arm(-0.35, 0.12, -1.15, 0, 0.3), hy: 0, hz: 0, gx: 0, gy: 0.06, bob: 2.2 },
  point: { r: arm(0.05, 0.18, -0.3, 0, 0.55), l: arm(0, -1.45, -0.1, -0.1, 1, 0), hy: -0.45, hz: 0.04, gx: -0.06, gy: 0, bob: 1.4 },
  cheer: { r: arm(0, 2.55, 0, 0.35, 0), l: arm(0, -2.55, 0, -0.35, 0), hy: 0, hz: 0, gx: 0, gy: 0, bob: 3.2 },
  love: { r: arm(-0.45, -0.3, -1.35, -0.55, 0.9), l: arm(-0.45, 0.3, -1.35, 0.55, 0.9), hy: 0, hz: 0.05, gx: 0, gy: 0, bob: 1.3 },
}

type ArmRefs = {
  shoulder: React.RefObject<THREE.Group | null>
  elbow: React.RefObject<THREE.Group | null>
  fingers: React.RefObject<THREE.Group | null>
}

/* a chunky glove finger: two rounded segments that curl toward the palm */
function Finger({ x, len }: { x: number; len: number }) {
  return (
    <group position={[x, -0.15, 0.01]}>
      <mesh position={[0, -len / 2, 0]}>
        <capsuleGeometry args={[0.03, len, 8, 14]} />
        <Satin />
      </mesh>
      <group position={[0, -len - 0.005, 0]}>
        <mesh position={[0, -len * 0.4, 0]}>
          <capsuleGeometry args={[0.028, len * 0.65, 8, 14]} />
          <Satin />
        </mesh>
      </group>
    </group>
  )
}

/* smooth arm: shoulder ball → upper arm → elbow → forearm → glove hand */
function Arm({ side, refs }: { side: 1 | -1; refs: ArmRefs }) {
  return (
    <group ref={refs.shoulder} position={[0.5 * side, -0.72, 0]}>
      <mesh>
        <sphereGeometry args={[0.135, 32, 32]} />
        <Satin />
      </mesh>
      <mesh position={[0, -0.15, 0]}>
        <capsuleGeometry args={[0.115, 0.16, 10, 20]} />
        <Satin />
      </mesh>
      <group ref={refs.elbow} position={[0, -0.3, 0]}>
        <mesh>
          <sphereGeometry args={[0.105, 24, 24]} />
          <Satin />
        </mesh>
        <mesh position={[0, -0.13, 0]}>
          <capsuleGeometry args={[0.1, 0.14, 10, 20]} />
          <Satin />
        </mesh>
        {/* glove hand */}
        <group position={[0, -0.27, 0]}>
          <mesh position={[0, -0.07, 0]} scale={[1.05, 1, 0.62]}>
            <sphereGeometry args={[0.1, 28, 28]} />
            <Satin />
          </mesh>
          <group ref={refs.fingers}>
            {/* index (next to the thumb), middle, ring, little */}
            <Finger x={-0.064 * side} len={0.06} />
            <Finger x={-0.021 * side} len={0.068} />
            <Finger x={0.022 * side} len={0.064} />
            <Finger x={0.062 * side} len={0.052} />
            <group position={[-0.095 * side, -0.06, 0.02]} rotation={[0, 0, -0.75 * side]}>
              <mesh position={[0, -0.045, 0]}>
                <capsuleGeometry args={[0.032, 0.06, 8, 14]} />
                <Satin />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}

function useArmRefs(): ArmRefs {
  return { shoulder: useRef<THREE.Group>(null), elbow: useRef<THREE.Group>(null), fingers: useRef<THREE.Group>(null) }
}

function driveArm(refs: ArmRefs, a: ArmT, extraZ: number, extraEz: number, dt: number) {
  const s = refs.shoulder.current!
  const e = refs.elbow.current!
  s.rotation.x = damp(s.rotation.x, a.sx, 6, dt)
  s.rotation.z = damp(s.rotation.z, a.sz + extraZ, 6, dt)
  e.rotation.x = damp(e.rotation.x, a.ex, 6, dt)
  e.rotation.z = damp(e.rotation.z, a.ez + extraEz, 6, dt)
  const f = refs.fingers.current!.children
  for (let i = 0; i < 4; i++) {
    const g = f[i] as THREE.Group
    const curl = i === 0 ? a.index : a.curl
    g.rotation.x = damp(g.rotation.x, -curl * 1.3, 8, dt)
    const tip = g.children[1] as THREE.Group
    tip.rotation.x = damp(tip.rotation.x, -curl * 1.5, 8, dt)
  }
  const thumb = f[4] as THREE.Group
  thumb.rotation.x = damp(thumb.rotation.x, -a.curl * 0.9, 8, dt)
}

const JUGGLE = ['#3776ab', '#ffd43b', ACCENT, '#10b981']

function Byte({ pose, eyes, poke }: { pose: Pose; eyes: Eyes; poke: number }) {
  const geo = useGeometry()
  const root = useRef<THREE.Group>(null)
  const head = useRef<THREE.Group>(null)
  const face = useRef<THREE.Group>(null)
  const R = useArmRefs()
  const L = useArmRefs()
  const core = useRef<THREE.Group>(null)
  const inner = useRef<THREE.PointLight>(null)
  const blinkL = useRef<THREE.Group>(null)
  const blinkR = useRef<THREE.Group>(null)
  const balls = useRef<THREE.Group>(null)
  const hearts = useRef<THREE.Group>(null)
  const dots = useRef<THREE.Group>(null)
  const hop = useRef(-10)
  const nextBlink = useRef(2)
  const clock = useRef(0)

  // hop on every new section and every poke
  useEffect(() => {
    hop.current = clock.current
  }, [pose])
  useEffect(() => {
    if (poke) hop.current = clock.current
  }, [poke])

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05)
    const t = (clock.current += dt)
    const p = POSES[pose]

    // body: float + hop + slight lean toward the pointer
    const h = Math.min(Math.max((t - hop.current) / 0.55, 0), 1)
    const hopY = Math.sin(h * Math.PI) * 0.25
    const r = root.current!
    r.position.y = Math.sin(t * p.bob) * 0.045 + hopY
    r.rotation.z = damp(r.rotation.z, -pointer.x * 0.05, 4, dt)
    r.rotation.y = damp(r.rotation.y, pointer.x * 0.18, 3, dt)

    // head: pose turn + follow the pointer; the face glides a little with the gaze
    const hd = head.current!
    hd.rotation.y = damp(hd.rotation.y, p.hy + pointer.x * 0.3, 5, dt)
    hd.rotation.x = damp(hd.rotation.x, -pointer.y * 0.16, 5, dt)
    hd.rotation.z = damp(hd.rotation.z, p.hz + (pose === 'think' ? Math.sin(t * 1.3) * 0.04 : 0), 5, dt)
    const fc = face.current!
    fc.position.x = damp(fc.position.x, p.gx + pointer.x * 0.03, 6, dt)
    fc.position.y = damp(fc.position.y, p.gy + pointer.y * 0.02, 6, dt)

    // arms: the wave swings the forearm from the elbow
    const wave = pose === 'wave' ? Math.sin(t * 8) * 0.35 : 0
    const cheer = pose === 'cheer' ? Math.sin(t * 7) * 0.15 : 0
    const sway = pose === 'point' ? Math.sin(t * 3) * 0.04 : 0
    driveArm(R, p.r, cheer, wave, dt)
    driveArm(L, p.l, -cheer - sway, 0, dt)

    // blink
    if (t > nextBlink.current) nextBlink.current = t + 2.5 + Math.random() * 3
    const b = nextBlink.current - t < 0.13 ? 0.12 : 1
    for (const e of [blinkL.current, blinkR.current]) if (e) e.scale.y = damp(e.scale.y, b, 30, dt)

    // inner light breathes
    const pulse = 0.9 + Math.sin(t * 2.4) * 0.1
    core.current!.scale.setScalar(pulse)
    inner.current!.intensity = 0.9 * pulse

    // props per pose
    balls.current!.visible = pose === 'juggle'
    balls.current!.children.forEach((c, i) => {
      const a = t * 3.2 + (i / JUGGLE.length) * Math.PI * 2
      c.position.set(Math.cos(a) * 0.42, -1.2 + Math.abs(Math.sin(a)) * 0.5, 0.72)
      c.rotation.set(t * 2 + i, t * 3, 0)
    })
    hearts.current!.visible = pose === 'love'
    hearts.current!.children.forEach((c, i) => {
      const k = (t * 0.45 + i / 4) % 1
      c.position.set(Math.sin(k * 6 + i * 2) * 0.22 + (i % 2 ? 0.8 : -0.8), -0.4 + k * 1.3, 0.2)
      c.scale.setScalar(Math.sin(k * Math.PI) * 1.1)
    })
    dots.current!.visible = pose === 'think'
    dots.current!.children.forEach((c, i) => c.scale.setScalar(0.6 + Math.max(0, Math.sin(t * 4 - i * 0.9)) * 0.6))
  })

  const light = pose === 'love' ? C.pink : pose === 'cheer' ? C.gold : ACCENT
  return (
    <group ref={root}>
      {/* ---------- head: round helmet, curved glass visor ---------- */}
      <group ref={head} position={[0, 0.06, 0]}>
        <group scale={[1, 0.9, 0.88]}>
          <mesh>
            <sphereGeometry args={[HEAD_R, 72, 56]} />
            <Satin />
          </mesh>
          <mesh geometry={geo.visor}>
            <meshPhysicalMaterial color={C.visor} roughness={0.06} metalness={0.3} clearcoat={1} clearcoatRoughness={0.03} alphaMap={geo.mask} alphaTest={0.5} />
          </mesh>
          {/* ears: dark caps with a glowing ring */}
          {[-1, 1].map((s) => (
            <group key={s} position={[(HEAD_R - 0.03) * s, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <mesh>
                <cylinderGeometry args={[0.2, 0.2, 0.1, 40]} />
                <Satin />
              </mesh>
              <mesh position={[0, -0.055 * s, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.165, 0.032, 14, 48]} />
                <Glow color={light} />
              </mesh>
            </group>
          ))}
        </group>
        {/* face, floating just in front of the glass */}
        <group ref={face}>
          <group position={[-0.19, 0.05, 0.555]} rotation={[0, -0.32, 0]}>
            <Eye kind={eyes} geo={geo} blink={blinkL} />
          </group>
          <group position={[0.19, 0.05, 0.555]} rotation={[0, 0.32, 0]}>
            <Eye kind={eyes} geo={geo} blink={blinkR} />
          </group>
          <mesh position={[0, -0.1, 0.57]} rotation={[0, 0, Math.PI]} scale={pose === 'cheer' ? [1.15, 1.3, 1] : 1}>
            <torusGeometry args={[0.1, 0.022, 12, 36, Math.PI]} />
            <Glow color={C.face} />
          </mesh>
        </group>
        {/* thinking dots */}
        <group ref={dots} position={[0.66, 0.66, 0]}>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[i * 0.15, i * 0.11, 0]}>
              <sphereGeometry args={[0.032 + i * 0.012, 16, 16]} />
              <Glow />
            </mesh>
          ))}
        </group>
      </group>

      {/* ---------- body: an egg with a glowing chest ring ---------- */}
      <mesh position={[0, -0.47, 0]} geometry={geo.body}>
        <Satin />
      </mesh>
      <group position={[0, -0.92, 0.468]} rotation={[-0.06, 0, 0]}>
        <group ref={core}>
          <mesh>
            <torusGeometry args={[0.13, 0.032, 16, 48]} />
            <Glow color={light} />
          </mesh>
        </group>
        <mesh position={[0, 0, -0.01]}>
          <circleGeometry args={[0.11, 40]} />
          <meshBasicMaterial color="#08090b" />
        </mesh>
      </group>
      <pointLight ref={inner} position={[0, -1.05, 0.7]} color={light} intensity={0.9} distance={1.2} decay={2} />

      <Arm side={1} refs={R} />
      <Arm side={-1} refs={L} />

      {/* props */}
      <group ref={balls}>
        {JUGGLE.map((c) => (
          <mesh key={c}>
            <boxGeometry args={[0.14, 0.14, 0.14]} />
            <meshPhysicalMaterial color={c} roughness={0.3} clearcoat={1} />
          </mesh>
        ))}
      </group>
      <group ref={hearts}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} geometry={geo.heart}>
            <Glow color={C.pink} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

/* Bit: a small satin drone with a glowing eye ring, orbiting Byte */
function Bit({ pose }: { pose: Pose }) {
  const g = useRef<THREE.Group>(null)
  const t = useRef(0)
  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05)
    t.current += dt * (pose === 'cheer' ? 2.4 : pose === 'think' ? 0.6 : 1.1)
    const a = t.current
    g.current!.position.set(Math.cos(a) * 1.0, 0.5 + Math.sin(a * 2) * 0.12, Math.sin(a) * 0.7)
    g.current!.rotation.y = -a + Math.PI / 2
  })
  return (
    <group ref={g} scale={0.7}>
      <mesh>
        <sphereGeometry args={[0.2, 40, 40]} />
        <Satin />
      </mesh>
      <mesh position={[0, 0.01, 0.185]}>
        <circleGeometry args={[0.085, 32]} />
        <meshPhysicalMaterial color={C.visor} roughness={0.05} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.01, 0.19]}>
        <torusGeometry args={[0.06, 0.014, 10, 32]} />
        <Glow />
      </mesh>
    </group>
  )
}

export default function RobotScene({ pose, eyes, poke, paused, onReady }: { pose: Pose; eyes: Eyes; poke: number; paused?: boolean; onReady?: () => void }) {
  return (
    <Canvas
      // measure the real layout size: the wrapper is CSS-scaled while it flies, and must not be scaled twice
      resize={{ offsetSize: true, scroll: false }}
      frameloop={paused ? 'never' : 'always'}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.2], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'none' }}
      onCreated={() => requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()))}
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[-3, 4, 4]} intensity={1.6} />
      {/* soft rim lights so the black shape reads on dark backgrounds */}
      <directionalLight position={[-4, 2, -3]} intensity={1.6} color="#c9dcff" />
      <directionalLight position={[4, 1, -3]} intensity={1.2} color="#c9dcff" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.2} position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[6, 6, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[4, 6, 1]} />
        {/* off-centre, so the curved visor shows a soft glint */}
        <Lightformer form="rect" intensity={2.5} position={[-3, 3, 5]} rotation={[-0.5, -0.5, 0]} scale={[1.6, 0.8, 1]} />
      </Environment>
      <group position={[0, 0.42, 0]} scale={1.02}>
        <Byte pose={pose} eyes={eyes} poke={poke} />
        <Bit pose={pose} />
      </group>
      <ContactShadows position={[0, -1.4, 0]} opacity={0.35} scale={3} blur={2.6} far={1.5} />
    </Canvas>
  )
}
