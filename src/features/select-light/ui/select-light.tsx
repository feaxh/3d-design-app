import clsx from 'clsx'

export const SelectLight = () => {
  const buttons = [
    { id: 0, name: 'spot' },
    { id: 1, name: 'area' },
    { id: 2, name: 'target' },
    { id: 3, name: 'sun' },
  ]

  return (
    <div className="flex flex-col gap-2">
      <h2 className="title">Lighting</h2>
      <ul className="grid grid-cols-2 gap-4">
        {buttons.map((button) => (
          <li key={button.id}>
            <button
              type="button"
              className={clsx(
                'flex size-28 cursor-pointer items-end border border-black p-4 capitalize transition-colors hover:bg-black hover:text-white',
                { 'bg-black text-white': button.id === 1 },
              )}
            >
              {button.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
