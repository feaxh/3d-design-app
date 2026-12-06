import type { InputHTMLAttributes } from 'react'

export const Slider = ({ ...props }: InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <>
      <input
        {...props}
        id="default-range"
        type="range"
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-black"
      />
    </>
  )
}
