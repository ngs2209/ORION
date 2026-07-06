import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Three.js hero scene: a stylised conveyor roller/drum that
 * - idles with a slow auto-rotation
 * - tilts toward the mouse position (parallax)
 * - spins faster as the user scrolls down the page
 * Respects prefers-reduced-motion by rendering a single static frame.
 */
export function RollerScene({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const safeContainer: HTMLDivElement = container

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const width = container.clientWidth
    const height = container.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.set(0, 0.4, 6.2)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.55)
    scene.add(ambient)
    const key = new THREE.PointLight(0x18c4f0, 2.2, 20)
    key.position.set(3, 3, 4)
    scene.add(key)
    const rim = new THREE.PointLight(0xff7a1a, 1.4, 20)
    rim.position.set(-4, -2, -3)
    scene.add(rim)

    // Roller group: central shaft + tube body + end discs, banded to suggest a conveyor roller
    const group = new THREE.Group()

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0c2a55,
      metalness: 0.6,
      roughness: 0.35,
    })
    const bandMat = new THREE.MeshStandardMaterial({
      color: 0x18c4f0,
      metalness: 0.4,
      roughness: 0.3,
      emissive: 0x062a3d,
      emissiveIntensity: 0.4,
    })
    const shaftMat = new THREE.MeshStandardMaterial({
      color: 0xb9c2d6,
      metalness: 0.85,
      roughness: 0.25,
    })

    const tube = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 3.6, 48), bodyMat)
    tube.rotation.z = Math.PI / 2
    group.add(tube)

    // Decorative bands
    for (let i = -1; i <= 1; i++) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.18, 48), bandMat)
      band.rotation.z = Math.PI / 2
      band.position.x = i * 1.1
      group.add(band)
    }

    // Shaft protruding from each end
    const shaftGeo = new THREE.CylinderGeometry(0.32, 0.32, 1.4, 24)
    const shaftLeft = new THREE.Mesh(shaftGeo, shaftMat)
    shaftLeft.rotation.z = Math.PI / 2
    shaftLeft.position.x = -2.4
    group.add(shaftLeft)
    const shaftRight = shaftLeft.clone()
    shaftRight.position.x = 2.4
    group.add(shaftRight)

    // End bearings
    const bearingGeo = new THREE.SphereGeometry(0.42, 24, 24)
    const bearingMat = new THREE.MeshStandardMaterial({ color: 0x1a2236, metalness: 0.7, roughness: 0.4 })
    const bearingLeft = new THREE.Mesh(bearingGeo, bearingMat)
    bearingLeft.position.x = -3.0
    group.add(bearingLeft)
    const bearingRight = bearingLeft.clone()
    bearingRight.position.x = 3.0
    group.add(bearingRight)

    group.rotation.x = 0.15
    scene.add(group)

    // Subtle particle field (suggests an industrial / metallic backdrop)
    const particleCount = 80
    const particlesGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2
    }
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particlesMat = new THREE.PointsMaterial({ color: 0x4fd8ff, size: 0.035, transparent: true, opacity: 0.55 })
    const particles = new THREE.Points(particlesGeo, particlesMat)
    scene.add(particles)

    let targetRotX = 0.15
    let targetRotY = 0
    let scrollSpin = 0
    let frameId: number

    function onPointerMove(e: PointerEvent) {
      const rect = safeContainer.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      targetRotY = nx * 0.6
      targetRotX = 0.15 + ny * 0.3
    }

    function onScroll() {
      scrollSpin = window.scrollY * 0.0009
    }

    if (!reducedMotion) {
      window.addEventListener('pointermove', onPointerMove)
      window.addEventListener('scroll', onScroll, { passive: true })
    }

    function animate() {
      if (!reducedMotion) {
        group.rotation.y += 0.0045 + scrollSpin
        group.rotation.x += (targetRotX - group.rotation.x) * 0.05
        group.rotation.z += (targetRotY - group.rotation.z) * 0.05
        particles.rotation.y += 0.0006
        frameId = requestAnimationFrame(animate)
      }
      renderer.render(scene, camera)
    }
    animate()

    function onResize() {
      if (!containerRef.current) return
      const w = containerRef.current.clientWidth
      const h = containerRef.current.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      if (frameId) cancelAnimationFrame(frameId)
      renderer.dispose()
      bodyMat.dispose()
      bandMat.dispose()
      shaftMat.dispose()
      bearingMat.dispose()
      particlesMat.dispose()
      particlesGeo.dispose()
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={containerRef} className={className} aria-hidden="true" />
}
