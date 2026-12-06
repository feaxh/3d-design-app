import { AdjustLightParams } from '@features/adjust-light-params'
import { SelectLight } from '@features/select-light'

export const LightingBar = () => {
  return (
    <div className="flex flex-col gap-8">
      <SelectLight />
      <AdjustLightParams />
    </div>
  )
}
