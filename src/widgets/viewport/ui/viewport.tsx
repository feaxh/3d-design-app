import { Canvas } from '@react-three/fiber'

export const Viewport = () => {
  return (
    <>
      <Canvas>
        <mesh rotation={[0, 35, 0]}>
          <boxGeometry />
          <meshPhongMaterial color="royalblue" />
        </mesh>
      </Canvas>
    </>
  )
}
