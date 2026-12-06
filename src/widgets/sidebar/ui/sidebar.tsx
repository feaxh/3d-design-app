import { Tools } from '@entities/tools'

export const Sidebar = () => {
  return (
    <>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="font-medium text-gray-400">Forms</h2>
          <ul className="flex items-center gap-2">
            <li className="text-sm font-bold">Cube</li>
            <li className="text-sm font-bold">Pyramid</li>
            <li className="text-sm font-bold">Ball</li>
            <li className="text-sm font-bold">Cylinder</li>
          </ul>
        </div>
        <Tools />
      </div>
    </>
  )
}
