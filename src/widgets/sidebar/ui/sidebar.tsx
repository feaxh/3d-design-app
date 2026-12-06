import { SelectForm } from '@features/select-form'
import { SelectTool } from '@features/select-tool'

export const Sidebar = () => {
  return (
    <>
      <div className="flex flex-col gap-8">
        <SelectForm />
        <SelectTool />
      </div>
    </>
  )
}
