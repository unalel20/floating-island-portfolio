import { Canvas, useThree, useFrame } from '@react-three/fiber'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * CameraRig
 * - Kamerayı sahnenin etrafında dairesel döndürür
 * - Scroll progress (0–1) → angle (0–2π)
 * - Yavaş & sinematik scrub
 */
function CameraRig() {
    const { camera } = useThree()

    // GSAP animate edebilsin diye plain object
    const angle = useRef({ value: 0 })

    // Her frame kamerayı açıya göre konumlandır
    useFrame(() => {
        const radius = 6

        // eslint-disable-next-line react-hooks/immutability
        camera.position.x = Math.sin(angle.current.value) * radius
        camera.position.z = Math.cos(angle.current.value) * radius
        camera.position.y = 1.5 // hafif yukarıdan bakış

        camera.lookAt(0, 0, 0) // sahnenin merkezi
    })

    // Scroll → angle bağlantısı
    useEffect(() => {
        let tween

        // delay GSAP initialization to ensure DOM is ready
        const timer = setTimeout(() => {
            console.log('ScrollTrigger initializing...')

            // Kill any existing tween first
            if (tween) tween.kill()

            // GSAP tween bound to the plain ref object — no React renders.
            tween = gsap.to(angle.current, {
                value: Math.PI * 2,
                ease: 'none',
                scrollTrigger: {
                    trigger: 'body',
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1.5, // sinematik yumuşatma
                    markers: true, // debug markers visible
                    onUpdate: (self) => {
                        console.log('scroll progress:', self.progress.toFixed(3))
                    },
                },
            })
            console.log('ScrollTrigger initialized')
        }, 200)

        return () => {
            console.log('Cleaning up ScrollTrigger...')
            clearTimeout(timer)
            if (tween) tween.kill()
            ScrollTrigger.getAll().forEach((t) => t.kill())
        }
    }, [])

    return null
}

export default function Scene() {
    return (
        <Canvas camera={{ position: [0, 1.5, 6], fov: 50 }}>
            {/* Işıklar */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1} />

            {/* Test objesi (ileride ada olacak) */}
            <mesh position={[2, 0, 0]}>
                <boxGeometry />
                <meshStandardMaterial color="orange" />
            </mesh>

            {/* Kamera kontrolü */}
            <CameraRig />
        </Canvas>
    )
}
