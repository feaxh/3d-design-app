export const Sidebar = () => {
  return (
    <>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="text-lg text-gray-400">Forms</h2>
          <ul className="flex items-center gap-2">
            <li>Cube</li>
            <li>Pyramid</li>
            <li>ball</li>
            <li>Cylinder</li>
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-lg text-gray-400">Tools</h2>
          <ul className="flex flex-col gap-2">
            <li>Render</li>
            <li>Rotation</li>
            <li>Texture</li>
            <li>Polygons</li>
            <li>Points</li>
            <li>Intrude</li>
          </ul>
        </div>
      </div>
    </>
  )
}
