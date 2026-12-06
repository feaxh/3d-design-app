export const Lighting = () => {
  const buttons = [
    { id: 0, name: 'spot' },
    { id: 1, name: 'area' },
    { id: 2, name: 'target' },
    { id: 3, name: 'sun' },
  ]

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-medium text-gray-400">Lighting</h2>
        <ul className="grid grid-cols-2 gap-4">
          {buttons.map((button) => (
            <li
              key={button.id}
              className="flex size-28 items-end border border-black p-4"
            >
              <button type="button">{button.name}</button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="text-lg text-gray-400">Brightness</h2>
        <input type="radio" name="" id="" />
      </div>
      <div>
        <h2 className="text-lg text-gray-400">Shadow Density</h2>
        <input type="radio" name="" id="" />
      </div>
    </div>
  )
}
