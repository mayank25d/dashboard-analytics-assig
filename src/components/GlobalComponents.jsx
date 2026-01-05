import { MoreVertIcon } from "./Icons"

export function InputField({type="text", placeholder, className=""}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`px-3 py-1 text-base border border-[rgba(58,53,65,0.23)] rounded-md focus:outline-none focus:text-black ${className}`}
    />
  )
}

export function TextButton({title}) {
  return (
    <button className="flex-1 text-right text-sm font-medium text-[#9155FD] hover:underline">
      {title}
    </button>
  )
}

export function MoreVertIconButton({onMoreClick}) {
  return (
    <button onClick={onMoreClick} className="p-1 hover:bg-[rgba(58,53,65,0.04)] rounded">
      <MoreVertIcon />
    </button>
  )
}