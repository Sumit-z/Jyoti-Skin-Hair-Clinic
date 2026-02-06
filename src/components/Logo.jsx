import React from 'react';

const Logo = ({ className = "h-12" }) => {
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <div className="flex flex-col">
                <div className="flex items-center gap-1">
                    {/* Icon */}
                    <div className="relative">
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            {/* Face profile */}
                            <path d="M15 8C15 8 12 12 12 18C12 24 15 28 15 28" stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round" />
                            {/* Hair strand */}
                            <path d="M20 5C20 5 25 8 25 15C25 22 20 25 20 25" stroke="#08aeb0" strokeWidth="2.5" strokeLinecap="round" />
                            <path d="M22 6C22 6 26 9 26 14C26 19 22 22 22 22" stroke="#08aeb0" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </div>
                    {/* Text */}
                    <div className="flex flex-col leading-none">
                        <span className="text-2xl font-black text-[#08aeb0] tracking-tight">JYOTI</span>
                        <span className="text-[10px] font-semibold text-gray-600 tracking-wider uppercase">skin & hair clinic</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Logo;
