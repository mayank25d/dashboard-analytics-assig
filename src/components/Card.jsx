export default function Card({ title, subTitle, image, alt, children, headerAction, removeHeader=false }) {
  return (
    <div className="flex flex-col bg-white rounded-md shadow-[0_2px_10px_0_rgba(58,53,65,0.10)] h-full w-full">
      {image && <img src={image} alt={alt} className="w-full object-contain" />}
      {removeHeader !== true && <div className="flex items-center justify-between px-5 py-5">
        <div className="flex flex-col">
          <h2 className="text-xl font-medium" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
            {title}
          </h2>
          <h6 className="text-xs mb-1" style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
            {subTitle}
          </h6>
        </div>
        <div className="flex items-center gap-2">
          {headerAction}
        </div>
      </div>}
      <div className="px-5 pb-5 flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  );
}
