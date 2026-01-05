import { stringToColor } from "@/app/utils";

export default function Timeline({ data }) {
  const attachmentTypeToIcon = {
    'pdf': '/icons/pdf.svg',
    'contact' : '/icons/colored-avatar.svg'
  }

  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full shrink-0" style={{ background: stringToColor(data.title).bg }}></div>
        <div className="w-px flex-1 bg-[rgba(58,53,65,0.12)] my-1"></div>
      </div>
      <div className="flex-1">
        <div className="flex items-start justify-between mb-1">
          <div className='flex flex-col gap-1'>
            <h3 className="text-base font-semibold" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
              {data.title}
            </h3>
            <h5 className='text-xs font-semibold text-[rgba(58,53,65,0.38)]'>{data.desc}</h5>
            {data.attachmentData && (
              <div className='flex gap-2'>
                <img src={attachmentTypeToIcon[data.attachmentType]} alt={data.attachmentType} className='h-5 w-5' />
                <h5 className='text-xs font-semibold text-[rgba(58,53,65,0.38)]'>{data.attachmentData}</h5>
              </div>
            )}
          </div>
          <span className="text-xs font-semibold text-[rgba(58,53,65,0.38)]">
            {data.time}
          </span>
        </div>
      </div>
    </div>
  );
}