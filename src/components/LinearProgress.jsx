export default function LinearProgress({progress, showText}) {
  return (
    <div className="flex items-center justify-center gap-5 py-2">
      <div className="relative w-25 h-1.5">
        <div 
          className="absolute inset-0 rounded"
          style={{ background: 'linear-gradient(0deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0.88) 100%), #9155FD' }}
        ></div>
        <div 
          className="absolute left-0 top-0 h-full rounded"
          style={{ 
            width: `${progress}%`,
            background: '#9155FD'
          }}
        ></div>
      </div>
      {showText && <span className="text-sm font-normal leading-5 tracking-[0.15px]" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
        {progress}%
      </span>}
    </div>
  )
}