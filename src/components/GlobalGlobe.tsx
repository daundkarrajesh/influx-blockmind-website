
import {
  AdditiveBlending,
  BackSide,
  Color,
  MathUtils,
  QuadraticBezierCurve3,
  SRGBColorSpace,
  ShaderMaterial,
  TextureLoader,
  TubeGeometry,
  Vector3,
} from 'three'

import type { Group, Mesh } from 'three'

import {
  Canvas,
  useFrame,
  useLoader,
  useThree,
} from '@react-three/fiber'

import { useEffect, useMemo, useRef } from 'react'

type City = {
  name: string
  latitude: number
  longitude: number
}

const CITIES: City[] = [
  { name: 'Mumbai', latitude: 19.076, longitude: 72.8777 },
  { name: 'Dubai', latitude: 25.2048, longitude: 55.2708 },
  { name: 'London', latitude: 51.5072, longitude: -0.1276 },
  { name: 'New York', latitude: 40.7128, longitude: -74.006 },
  { name: 'Singapore', latitude: 1.3521, longitude: 103.8198 },
  { name: 'Tokyo', latitude: 35.6762, longitude: 139.6503 },
]

const ROUTES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [0, 4],
  [4, 5],
  [1, 4],
] as const

const EARTH_RADIUS = 1.65
const CLOUD_RADIUS = 1.672
const CITY_RADIUS = 1.695
const ROUTE_RADIUS = 1.695

function cityPosition(
  latitude: number,
  longitude: number,
  radius: number,
) {
  const lat = MathUtils.degToRad(latitude)
  const lon = MathUtils.degToRad(longitude)

  return new Vector3(
    -radius * Math.cos(lat) * Math.cos(lon),
    radius * Math.sin(lat),
    radius * Math.cos(lat) * Math.sin(lon),
  )
}

function RenderTicker() {
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      invalidate()
    }, 1000 / 30)

    return () => window.clearInterval(intervalId)
  }, [invalidate])

  return null
}

function IntelligenceWaves() {
  const createWaveMaterial = (color: string, opacity: number) =>
    new ShaderMaterial({
      uniforms: {
        waveColor: { value: new Color(color) },
        waveOpacity: { value: opacity },
      },
      vertexShader: `
        varying vec3 vViewPosition;

        void main() {
          vec4 viewPosition =
            modelViewMatrix * vec4(position, 1.0);

          vViewPosition = -viewPosition.xyz;

          gl_Position = projectionMatrix * viewPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 waveColor;
        uniform float waveOpacity;

        varying vec3 vViewPosition;

        void main() {
          float frontVisibility = smoothstep(
            -0.12,
            0.20,
            vViewPosition.z
          );

          float visibility = mix(
            0.08,
            1.0,
            frontVisibility
          );

          gl_FragColor = vec4(
            waveColor,
            waveOpacity * visibility
          );
        }
      `,
      transparent: true,
      blending: AdditiveBlending,
      depthTest: true,
      depthWrite: false,
      toneMapped: false,
    })

  const cyanMaterial = useMemo(
    () => createWaveMaterial('#35d8ff', 0.55),
    [],
  )

  const blueMaterial = useMemo(
    () => createWaveMaterial('#287bff', 0.36),
    [],
  )

  useEffect(() => {
    return () => {
      cyanMaterial.dispose()
      blueMaterial.dispose()
    }
  }, [cyanMaterial, blueMaterial])

  return (
    <group>
      <mesh rotation={[0.72, 0.2, 0.25]} renderOrder={2}>
        <torusGeometry args={[1.78, 0.005, 8, 320]} />
        <primitive object={cyanMaterial} attach="material" />
      </mesh>

      <mesh rotation={[1.15, 1.1, -0.55]} renderOrder={2}>
        <torusGeometry args={[1.82, 0.004, 8, 320]} />
        <primitive object={blueMaterial} attach="material" />
      </mesh>
    </group>
  )
}

function CityNode({ city }: { city: City }) {
  const nodeRef = useRef<Group>(null)

  const position = useMemo(
    () => cityPosition(city.latitude, city.longitude, CITY_RADIUS),
    [city],
  )

  useFrame((state) => {
    if (!nodeRef.current) return

    const pulse =
      1 + Math.sin(state.clock.elapsedTime * 2.2 + city.latitude) * 0.16

    nodeRef.current.scale.setScalar(pulse)
  })

  return (
    <group ref={nodeRef} position={position}>
      <mesh>
        <sphereGeometry args={[0.021, 16, 16]} />
        <meshBasicMaterial
          color="#c5f8ff"
          toneMapped={false}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.052, 20, 20]} />
        <meshBasicMaterial
          color="#20cfff"
          transparent
          opacity={0.20}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

function IntelligenceRoute({
  from,
  to,
  index,
}: {
  from: City
  to: City
  index: number
}) {
  const pulseRef = useRef<Mesh>(null)

  const curve = useMemo(() => {
    const start = cityPosition(
      from.latitude,
      from.longitude,
      ROUTE_RADIUS,
    )

    const end = cityPosition(
      to.latitude,
      to.longitude,
      ROUTE_RADIUS,
    )

    const middle = start.clone().add(end).normalize()
    middle.multiplyScalar(1.91)

    return new QuadraticBezierCurve3(start, middle, end)
  }, [from, to])

  const routeGeometry = useMemo(
    () => new TubeGeometry(curve, 100, 0.0035, 8, false),
    [curve],
  )

  useEffect(() => {
    return () => routeGeometry.dispose()
  }, [routeGeometry])

  useFrame((state) => {
    if (!pulseRef.current) return

    const progress =
      (state.clock.elapsedTime * 0.12 + index * 0.17) % 1

    pulseRef.current.position.copy(curve.getPointAt(progress))
  })

  return (
    <group>
      <mesh geometry={routeGeometry} renderOrder={3}>
        <meshBasicMaterial
          color="#22cfff"
          transparent
          opacity={0.68}
          blending={AdditiveBlending}
          depthTest
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={pulseRef} renderOrder={4}>
        <sphereGeometry args={[0.017, 16, 16]} />
        <meshBasicMaterial
          color="#c7f8ff"
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

function CityIntelligence() {
  return (
    <group>
      {ROUTES.map(([fromIndex, toIndex], index) => (
        <IntelligenceRoute
          key={`${fromIndex}-${toIndex}`}
          from={CITIES[fromIndex]}
          to={CITIES[toIndex]}
          index={index}
        />
      ))}

      {CITIES.map((city) => (
        <CityNode key={city.name} city={city} />
      ))}
    </group>
  )
}

function Clouds({ texture }: { texture: ReturnType<typeof useLoader> }) {
  const cloudRef = useRef<Mesh>(null)

  const material = useMemo(
    () =>
      new ShaderMaterial({
        uniforms: {
          cloudMap: { value: texture },
          cloudOpacity: { value: 0.48 },
        },
        vertexShader: `
          varying vec2 vUv;
          varying vec3 vNormal;
          varying vec3 vViewPosition;

          void main() {
            vUv = uv;

            vec4 viewPosition =
              modelViewMatrix * vec4(position, 1.0);

            vNormal = normalize(normalMatrix * normal);
            vViewPosition = -viewPosition.xyz;

            gl_Position = projectionMatrix * viewPosition;
          }
        `,
        fragmentShader: `
          uniform sampler2D cloudMap;
          uniform float cloudOpacity;

          varying vec2 vUv;
          varying vec3 vNormal;
          varying vec3 vViewPosition;

          void main() {
            vec4 cloudSample = texture2D(cloudMap, vUv);

            float cloudMask = smoothstep(
              0.035,
              0.48,
              cloudSample.a
            );

            vec3 normal = normalize(vNormal);
            vec3 viewDirection = normalize(vViewPosition);

            float facing = max(
              dot(normal, viewDirection),
              0.0
            );

            float visibility = smoothstep(
              0.0,
              0.16,
              facing
            );

            float alpha =
              cloudMask * cloudOpacity * visibility;

            if (alpha < 0.015) discard;

            gl_FragColor = vec4(
              vec3(0.96, 0.98, 1.0),
              alpha
            );
          }
        `,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    [texture],
  )

  useEffect(() => {
    return () => material.dispose()
  }, [material])

  useFrame((_, delta) => {
    if (cloudRef.current) {
      cloudRef.current.rotation.y += delta * 0.031
    }
  })

  return (
    <mesh ref={cloudRef}>
      <sphereGeometry args={[CLOUD_RADIUS, 128, 128]} />
      <primitive object={material} attach="material" />
    </mesh>
  )
}

function Atmosphere() {
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewPosition;

          void main() {
            vec4 viewPosition =
              modelViewMatrix * vec4(position, 1.0);

            vNormal = normalize(normalMatrix * normal);
            vViewPosition = -viewPosition.xyz;

            gl_Position = projectionMatrix * viewPosition;
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          varying vec3 vViewPosition;

          void main() {
            vec3 normal = normalize(vNormal);
            vec3 viewDirection = normalize(vViewPosition);

            float fresnel = pow(
              1.0 - max(dot(normal, viewDirection), 0.0),
              4.5
            );

            vec3 atmosphereColor = vec3(0.05, 0.72, 1.0);
            float alpha = fresnel * 0.32;

            gl_FragColor = vec4(
              atmosphereColor,
              alpha
            );
          }
        `,
        side: BackSide,
        transparent: true,
        blending: AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  )

  useEffect(() => {
    return () => material.dispose()
  }, [material])

  return (
    <mesh>
      <sphereGeometry args={[1.685, 128, 128]} />
      <primitive object={material} attach="material" />
    </mesh>
  )
}

function Earth() {
  const earthRef = useRef<Group>(null)
  const elapsed = useRef(0)

  const [earthMap, cloudMap] = useLoader(
    TextureLoader,
    [
      '/textures/earth/earth_blue_marble.png',
      '/textures/earth/earth_clouds_1024.png',
    ],
  )

  const gl = useThree((state) => state.gl)

  useEffect(() => {
    earthMap.colorSpace = SRGBColorSpace
    earthMap.anisotropy = gl.capabilities.getMaxAnisotropy()
    earthMap.needsUpdate = true
  }, [earthMap, gl])

  useFrame((state, delta) => {
    elapsed.current += delta

    if (!earthRef.current) return

    earthRef.current.rotation.y += delta * 0.025

    earthRef.current.rotation.x = MathUtils.lerp(
      earthRef.current.rotation.x,
      state.pointer.y * 0.035,
      delta * 0.3,
    )

    earthRef.current.position.y =
      Math.sin(elapsed.current * 0.4) * 0.018
  })

  return (
    <group ref={earthRef}>
      <mesh>
        <sphereGeometry args={[EARTH_RADIUS, 128, 128]} />
        <meshStandardMaterial
          map={earthMap}
          roughness={0.95}
          metalness={0}
        />
      </mesh>

      <Clouds texture={cloudMap} />
      <Atmosphere />
      <IntelligenceWaves />
      <CityIntelligence />
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.85} />

      <directionalLight
        position={[4, 2, 5]}
        intensity={2.2}
        color="#ffffff"
      />

      <pointLight
        position={[-4, -2, 3]}
        intensity={0.4}
        color="#247bdb"
      />

      <Earth />
      <RenderTicker />
    </>
  )
}

export default function GlobalGlobe() {
  return (
    <div className="global-globe">
      <Canvas
        camera={{
          position: [0, 0, 5.0],
          fov: 42,
        }}
        dpr={[1, 1.5]}
        frameloop="demand"
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
