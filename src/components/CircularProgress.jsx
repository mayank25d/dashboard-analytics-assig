export default function CircularProgress({ 
  percentage = 75, 
  size = 30, 
  strokeWidth = 3,
  primaryColor = '#9155FD',
  backgroundColor = '#F4F5FA',
  showPercentage = false,
  className = ''
}) {
  // Calculate the radius and circumference
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  const center = size / 2;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transform: 'scaleY(-1)' }}
      >
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        
        {/* Progress arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke={primaryColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform={`rotate(-90 ${center} ${center})`}
          style={{
            transition: 'stroke-dashoffset 0.5s ease-in-out'
          }}
        />
      </svg>
      
      {/* Optional percentage text */}
      {showPercentage && (
        <div 
          className="absolute top-1/2 left-1/2 font-semibold"
          style={{
            transform: 'translate(-50%, -50%)',
            fontSize: `${size * 0.25}px`,
            color: 'rgba(58, 53, 65, 0.87)'
          }}
        >
          {percentage}%
        </div>
      )}
    </div>
  );
}
