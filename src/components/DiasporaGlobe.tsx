import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, Line, Html } from '@react-three/drei'
import * as THREE from 'three'

function GlobeCore() {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((_, d) => { ref.current.rotation.y += d * 0.15 })

  // Kenya approx coords → 3D position
  const kenya = useMemo(() => new THREE.Vector3().setFromSphericalCoords(
    2.4, Math.PI / 2 - (0 * Math.PI / 180), (37 * Math.PI / 180)
  ), [])

  const cities = useMemo(() => [
    { name: 'London', lat: 51.5, lon: -0.1 },
    { name: 'Dubai', lat: 25.2, lon: 55.3 },
    { name: 'New York', lat: 40.7, lon: -74 },
    { name: 'Toronto', lat: 43.6, lon: -79.3 },
    { name: 'Sydney', lat: -33.8, lon: 151.2 },
  ].map(c => ({
    ...c,
    pos: new THREE.Vector3().setFromSphericalCoords(
      2.4,
      Math.PI / 2 - (c.lat * Math.PI / 180),
      (c.lon * Math.PI / 180)
    )
  })), [])

  return (
    <group ref={ref}>
      <Sphere args={[2.3, 64, 64]}>
        <meshStandardMaterial color="#142D4E" roughness={0.7} metalness={0.3} emissive="#0a1a2f" emissiveIntensity={0.4} />
      </Sphere>
      <Sphere args={[2.32, 32, 32]}>
        <meshBasicMaterial color="#C6A15B" wireframe transparent opacity={0.12} />
      </Sphere>

      {/* Gold connection lines */}
      {cities.map((c) => {
        const mid = kenya.clone().add(c.pos).normalize().multiplyScalar(2.7)
        const curve = new THREE.QuadraticBezierCurve3(kenya, mid, c.pos)
        return (
          <Line key={c.name} points={curve.getPoints(40)} color="#C6A15B" lineWidth={1} transparent opacity={0.6} />
        )
      })}

      {/* Location dots */}
      {cities.map((c) => (
        <mesh key={c.name} position={c.pos}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshBasicMaterial color="#C6A15B" />
        </mesh>
      ))}

      {/* Kenya marker */}
      <mesh position={kenya}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial color="#D9B978" />
      </mesh>
      <Html position={kenya} center distanceFactor={8}>
        <div className="text-[#C6A15B] text-xs font-semibold whitespace-nowrap">Kenya</div>
      </Html>
    </group>
  )
}

export default function DiasporaGlobe() {
  return (
    <div className="w-full h-[420px] md:h-[500px] relative">
      <Suspense fallback={<div className="w-full h-full grid place-items-center text-[#C6A15B]">Loading globe…</div>}>
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }} style={{ background: 'transparent' }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} color="#F7F5F0" />
          <pointLight position={[-5, -3, -5]} intensity={0.6} color="#C6A15B" />
          <GlobeCore />
        </Canvas>
      </Suspense>
    </div>
  )
}