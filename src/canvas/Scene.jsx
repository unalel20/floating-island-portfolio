import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { useRef, useEffect } from "react";
import gsap from "gsap";

function CameraRig() {
    const { camera } = useThree();
    const angle = useRef(0);

    useFrame(() => {
        angle.current += 0.01; // Increment the angle for rotation
        camera.position.x = Math.sin(angle.current) * 6; // Radius of the circular path
        camera.position.z = Math.cos(angle.current) * 6; // Radius of the circular path
        camera.lookAt(0, 0, 0); // Look at the center of the scene
    });

    useEffect(() => {
        gsap.to(angle.current, {
            current: Math.PI * 2, // Rotate 360 degrees
            duration: 2, // Duration of the animation in seconds
            ease: "none", // Linear easing for constant speed
            repeat: -1, // Repeat indefinitely
        });
    }, []);

    return null; // This component doesn't render anything itself
}


export default function Scene() {

    return (
        <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.5} />
            <mesh >
                <boxGeometry />
                <meshStandardMaterial color="blue" />
            </mesh>
            <CameraRig />

        </Canvas>
    )
}