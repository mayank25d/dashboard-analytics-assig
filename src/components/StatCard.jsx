export default function StatCard({ title, items, linkText, onMoreClick }) {
  return (
    <div className="bg-white rounded-md shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-5 py-5">
        <h2 className="text-xl font-medium" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
          {title}
        </h2>
        <button 
          onClick={onMoreClick}
          className="p-1 hover:bg-[rgba(58,53,65,0.04)] rounded"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 8C13.1 8 14 7.1 14 6C14 4.9 13.1 4 12 4C10.9 4 10 4.9 10 6C10 7.1 10.9 8 12 8ZM12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10ZM12 16C10.9 16 10 16.9 10 18C10 19.1 10.9 20 12 20C13.1 20 14 19.1 14 18C14 16.9 13.1 16 12 16Z" fill="rgba(58, 53, 65, 0.54)"/>
          </svg>
        </button>
      </div>
      <div className="px-5 pb-5 space-y-4">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <div className={`w-10 h-10 ${item.bgColor} rounded-md flex items-center justify-center text-xl flex-shrink-0`}>
              {item.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold truncate" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
                {item.name}
              </div>
              <div className="text-xs truncate" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
                {item.description}
              </div>
            </div>
            <div 
              className="text-sm font-semibold"
              style={{ color: item.amount?.startsWith('+') ? '#56CA00' : '#FF4C51' }}
            >
              {item.amount}
            </div>
          </div>
        ))}
        {linkText && (
          <button className="text-[#9155FD] text-sm font-medium hover:underline">
            {linkText}
          </button>
        )}
      </div>
    </div>
  );
}
