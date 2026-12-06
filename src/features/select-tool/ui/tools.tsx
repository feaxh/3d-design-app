export const SelectTool = () => {
  const tools = [
    { id: 0, name: 'render' },
    { id: 1, name: 'rotation' },
    { id: 2, name: 'texture' },
    { id: 3, name: 'polygons' },
    { id: 4, name: 'points' },
    { id: 5, name: 'intrude' },
  ]

  return (
    <div className="flex flex-col gap-2">
      <h2 className="font-medium text-gray-400">Tools</h2>
      <ul className="flex flex-col gap-2">
        {tools.map((tool) => (
          <li key={tool.id} className="text-sm font-bold">
            <button
              type="button"
              className="inline-flex w-full cursor-pointer items-center gap-2 rounded px-4 py-2 capitalize transition-colors hover:bg-black hover:text-white"
            >
              <img src="/public/cube.svg" alt="" />
              {tool.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
