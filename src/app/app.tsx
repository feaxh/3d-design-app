import { Lighting } from '@entities/lighting'
import { Canvas } from '@react-three/fiber'
import { Sidebar } from '@widgets/sidebar'

export const App = () => {
  return (
    <div className="relative h-dvh w-dvw">
      <Canvas>
        <mesh rotation={[0, 35, 0]}>
          <boxGeometry />
          <meshPhongMaterial color="royalblue" />
        </mesh>
        <ambientLight intensity={Math.PI / 2} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.15}
          penumbra={1}
          decay={0}
          intensity={Math.PI}
        />
        <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
      </Canvas>
      <div className="absolute inset-0 flex items-center px-96">
        <div className="flex w-full justify-between">
          <Sidebar />
          <Lighting />
        </div>
      </div>
    </div>
  )
}
