export default function SectionSeparator({type}) {
  return (
    <div className="flex items-center gap-2.5 py-5 px-0">
      <div className="w-3.5 h-px" style={{ background: 'rgba(58, 53, 65, 0.12)' }}></div>
      <span className="text-xs leading-[19.9px] tracking-[0.4px]" style={{ color: 'rgba(58, 53, 65, 0.38)' }}>{type}</span>
      <div className="flex-1 h-px" style={{ background: 'rgba(58, 53, 65, 0.12)' }}></div>
    </div>
  )
}