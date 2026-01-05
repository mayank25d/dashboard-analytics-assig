import { stringToColor } from "@/app/utils";
import Card from "./Card";
import { MoreVertIcon, TrendDownIcon, TrendUpIcon } from "./Icons";

export function CardTable({ title, headers, headerAction, imageLink, imageAlt, rows, rowSections, removeCardHeader, onMoreClick }) {
  return (
    <Card title={title} headerAction={headerAction} image={imageLink} alt={imageAlt} removeHeader={removeCardHeader}>
      <div className="overflow-x-auto flex-1">
        <table className="w-full">
          <thead>
            {headers && <tr className="border-b border-[rgba(58,53,65,0.12)]">
              {headers.map((header, idx) => (
                <th
                  key={idx}
                  className="pb-3 text-left text-xs font-medium tracking-wider"
                  style={{ color: 'rgba(58, 53, 65, 0.87)' }}
                >
                  {header}
                </th>
              ))}
            </tr>}
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr className={`${rowSections && "border-t border-[rgba(58,53,65,0.12)]"}`} key={idx}>
                {row.map((cell, cellIdx) => (
                  <td key={cellIdx} className="py-2">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export function IdentityColumn({
  iconCSS="w-10 h-10", 
  titleCSS, 
  subTitleCSS, 
  icon, 
  alt, 
  title, 
  subTitle,
  titleAddOn
}) {
  return (
    <div className="flex items-center gap-3">
      <div className={`flex items-center justify-center ${iconCSS}`}>
        {typeof icon === "string" ? (
          <img
            src={icon}
            alt={alt}
            className="h-full w-full object-contain"
          />
        ) : (
          icon
        )}
      </div>
      <div className="flex-1">
        <div className="flex">
          <div className={`text-sm font-semibold text-[rgba(58,53,65,0.87)] ${titleCSS}`}>
            {title}
          </div>
          {titleAddOn}
        </div>
        
        {subTitle && <div className={`text-xs text-[rgba(58,53,65,0.87)] ${subTitleCSS}`}>
          {subTitle}
        </div>}
      </div>
    </div>
  );
}

export function DataColumn({className, value, valueSubtitle, progressIcon, trendIcon, badge=""}) {
  const badgeColor = stringToColor(badge);
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex flex-col">
        {value && 
          <div>
            <div className="text-sm font-semibold text-[rgba(58,53,65,0.87)]">
              {value}
            </div>
            {valueSubtitle && <div className={`text-xs text-[rgba(58,53,65,0.87)]`}>
              {valueSubtitle}
            </div>}
          </div>
        }
        {progressIcon}
      </div>
      {trendIcon === 'up' && <TrendUpIcon />}
      {trendIcon === 'down' && <TrendDownIcon />}
      {badge !== "" && 
        <span style={{backgroundColor: badgeColor.bg, color: badgeColor.text}} className="px-2 py-1 text-xs rounded-full whitespace-nowrap">
          {badge}
        </span>
      }
    </div>
  )
}
