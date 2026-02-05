import { Canvas } from "@react-three/fiber";

export default function Scene(){

    return (
        <Canvas camera={{position : [0, 0, 5]}}>
            <ambientLight intensity={0.5} />
            <mesh>
                <boxGeometry />
                <meshStandardMaterial color="orange" />
            </mesh>

        </Canvas>
    )
}