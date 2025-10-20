import React from 'react';

interface SvgIconProps {
  src: string;
  number: number;
  label?: string;
  alt?: string;
  className?: string;
  notification?: boolean;
  color?: string;
}

const Currency: React.FC<SvgIconProps> = ({
  src,
  color,
  number,
  notification = false,
  label = '',
  alt = 'icon',
  className = '',
}) => {
  return (
    <div className="relative font-semibold mr-4 flex items-center">
      {/* Number and Label */}
      <span className={color}>{number}</span>
      <span className={color}>{label}</span>

      {/* Currency Icon */}
      <div className="relative z-0">
        <img
          src={src}
          alt={alt}
          className={`h-4 translate-y-[-1px] relative z-0 ${className}`}
        />
        {notification && (
          <span
            className="absolute -top-[11px] left-[-4px] z-50 
              bg-[#ad3030] text-white text-xs font-semibold px-[4px]
              skew-x-[-17deg] text-[10px]"
          >
            <span className="block skew-x-[17deg] scale-[1.2]">New</span>
          </span>
        )}
      </div>
    </div>
  );
};

export default Currency;
