import { LightingBar } from '@widgets/lighting-bar'
import { Sidebar } from '@widgets/sidebar'

export const LayoutBase = () => {
  return (
    <>
      <div className="absolute inset-0 flex items-center px-96">
        <div className="flex w-full justify-between">
          <Sidebar />
          <LightingBar />
        </div>
      </div>
    </>
  )
}
