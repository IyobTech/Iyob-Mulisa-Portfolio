import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Lightweight, restrained Three.js Ethiopian Astrolabe sculpture:
 * - Concentric antique-gold geometric rings inspired by rock-hewn symmetry
 * - Translucent deep emerald floating crystal monolith core
 * - Subtle starlight constellation nodes responding gently to pointer parallax
 *
 * Automatically honors prefers-reduced-motion, pauses when offscreen, and
 * degrades cleanly when WebGL is unavailable.
 */
export function EthiopianAstrolabeCanvas({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      })
    } catch {
      return
    }

    const scene = new THREE.Scene()
    const width = Math.max(host.clientWidth, 1)
    const height = Math.max(host.clientHeight, 1)

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.set(0, 0.2, 7.6)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)

    // Lighting: restrained antique gold key + deep emerald rim + subtle cyan glints
    const ambient = new THREE.AmbientLight(0xd9e4de, 0.55)
    scene.add(ambient)

    const goldLight = new THREE.PointLight(0xd9b974, 24, 20)
    goldLight.position.set(4.5, 3.8, 4.2)
    scene.add(goldLight)

    const emeraldLight = new THREE.PointLight(0x199770, 22, 18)
    emeraldLight.position.set(-4.2, -2.5, 3.5)
    scene.add(emeraldLight)

    const cyanRim = new THREE.PointLight(0x4ec4cf, 8, 14)
    cyanRim.position.set(0, 4, -3)
    scene.add(cyanRim)

    const root = new THREE.Group()
    scene.add(root)

    // Core emerald glass monolith (faceted elongated octahedron)
    const coreGeo = new THREE.OctahedronGeometry(1.18, 0)
    coreGeo.scale(0.86, 1.58, 0.86)
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0c5c46'),
      metalness: 0.15,
      roughness: 0.18,
      transmission: 0.42,
      thickness: 1.4,
      transparent: true,
      opacity: 0.84,
      clearcoat: 0.85,
      clearcoatRoughness: 0.15,
    })
    const core = new THREE.Mesh(coreGeo, coreMat)
    root.add(core)

    // Fine gold wireframe cage surrounding the monolith
    const wireGeo = new THREE.EdgesGeometry(coreGeo)
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xd9b974,
      transparent: true,
      opacity: 0.62,
    })
    const wireCage = new THREE.LineSegments(wireGeo, wireMat)
    wireCage.scale.setScalar(1.045)
    core.add(wireCage)

    // Concentric antique-gold astrolabe rings
    const ringMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#c8a258'),
      metalness: 0.88,
      roughness: 0.28,
      transparent: true,
      opacity: 0.85,
    })

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.028, 16, 96), ringMat)
    ring1.rotation.x = Math.PI * 0.36
    root.add(ring1)

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.018, 16, 96), ringMat)
    ring2.rotation.y = Math.PI * 0.28
    ring2.rotation.x = -Math.PI * 0.22
    root.add(ring2)

    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(2.85, 0.012, 12, 108),
      new THREE.MeshBasicMaterial({
        color: 0x199770,
        transparent: true,
        opacity: 0.42,
      }),
    )
    ring3.rotation.x = Math.PI * 0.52
    ring3.rotation.y = Math.PI * 0.1
    root.add(ring3)

    // Small diamond nodes studded around outer ring (tibeb rhythm)
    const nodeGeo = new THREE.OctahedronGeometry(0.055, 0)
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xebd49d,
      metalness: 0.9,
      roughness: 0.2,
    })
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2
      const dot = new THREE.Mesh(nodeGeo, nodeMat)
      dot.position.set(Math.cos(angle) * 2.05, Math.sin(angle) * 2.05, 0)
      ring1.add(dot)
    }

    // Restrained golden dust constellation
    const starCount = 120
    const starPositions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      const r = 3.1 + Math.random() * 2.6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      starPositions[i * 3 + 1] = r * Math.cos(phi) * 0.85
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) * 0.65
    }
    const starsGeo = new THREE.BufferGeometry()
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    const starsMat = new THREE.PointsMaterial({
      color: 0xd9b974,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
    })
    const stars = new THREE.Points(starsGeo, starsMat)
    root.add(stars)

    // Pointer parallax target
    let targetX = 0
    let targetY = 0
    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5
      targetX = nx * 0.45
      targetY = ny * 0.35
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    // Resize observer
    const onResize = () => {
      if (!host) return
      const w = Math.max(host.clientWidth, 1)
      const h = Math.max(host.clientHeight, 1)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const ro = new ResizeObserver(onResize)
    ro.observe(host)

    // Pause when scrolled out of view
    let isVisible = true
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true
      },
      { threshold: 0.02 },
    )
    io.observe(host)

    let rafId = 0
    const clock = new THREE.Clock()

    const renderFrame = () => {
      const t = clock.getElapsedTime()
      if (!reducedMotion) {
        core.rotation.y = t * 0.16
        core.position.y = Math.sin(t * 0.55) * 0.08
        ring1.rotation.z = t * 0.11
        ring2.rotation.z = -t * 0.08
        ring3.rotation.z = t * 0.05
        stars.rotation.y = t * 0.025
      }
      root.rotation.y += (targetX - root.rotation.y) * 0.04
      root.rotation.x += (targetY - root.rotation.x) * 0.04
      renderer.render(scene, camera)
    }

    const animate = () => {
      rafId = window.requestAnimationFrame(animate)
      if (!isVisible) return
      renderFrame()
    }

    renderFrame()
    if (!reducedMotion) {
      animate()
    }

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      ro.disconnect()
      io.disconnect()
      coreGeo.dispose()
      coreMat.dispose()
      wireGeo.dispose()
      wireMat.dispose()
      ringMat.dispose()
      ring1.geometry.dispose()
      ring2.geometry.dispose()
      ring3.geometry.dispose()
      const ring3Material = ring3.material
      if (ring3Material instanceof THREE.Material) {
        ring3Material.dispose()
      }
      nodeGeo.dispose()
      nodeMat.dispose()
      starsGeo.dispose()
      starsMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={hostRef} className={className} aria-hidden="true" />
}
