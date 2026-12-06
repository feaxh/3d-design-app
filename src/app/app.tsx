import { LayoutBase } from '@layouts/index'
import { Viewport } from '@widgets/viewport'

export const App = () => {
  return (
    <div className="relative h-dvh w-dvw">
      <Viewport />
      <LayoutBase />
    </div>
  )
}
