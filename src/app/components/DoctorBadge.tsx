import svgPaths from '../../imports/svg-t857o0pt8u';

function Icon() {
  return (
    <div className="relative shrink-0 size-[18px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g>
          <path d={svgPaths.p3eeeaa80} stroke="#dfc558" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p2f14bd80} stroke="#dfc558" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer() {
  return (
    <div className="bg-[#dfc558]/20 relative rounded-full shrink-0 size-[36px]">
      <div className="flex items-center justify-center size-full">
        <Icon />
      </div>
    </div>
  );
}

function DoctorInfo() {
  return (
    <div className="flex-1 min-w-0">
      <div className="flex flex-col">
        <p className="font-bold text-[14px] leading-[20px] text-[#23575b] whitespace-nowrap">
          Dra. Maria Santis
        </p>
        <p className="text-[11px] leading-[14px] text-[#23575b]/70 whitespace-nowrap">
          OMD Nº 8749
        </p>
      </div>
    </div>
  );
}

export function DoctorBadge() {
  return (
    <div className="bg-white/95 backdrop-blur-sm flex gap-[10px] items-center p-3 rounded-xl shadow-[0px_20px_25px_0px_rgba(0,0,0,0.1),0px_8px_10px_0px_rgba(0,0,0,0.1)]">
      <IconContainer />
      <DoctorInfo />
    </div>
  );
}
