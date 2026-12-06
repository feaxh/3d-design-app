import { Slider } from '@shared/ui/slider'

export const AdjustLightParams = () => {
  return (
    <>
      <div>
        <h2 className="title">Brightness</h2>
        <Slider value={30} />
      </div>
      <div>
        <h2 className="title">Shadow Density</h2>
        <Slider value={10} />
      </div>
    </>
  )
}
