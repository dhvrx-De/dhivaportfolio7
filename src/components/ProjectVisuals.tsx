import { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  type: ProjectItem['visualType'];
}

export function ProjectVisual({ type }: ProjectVisualProps) {
  if (type === 'charge-guard') {
    return (
      <div className="group relative rounded-[12px] bg-[#121417] text-[#FBF8F3] p-6 sm:p-8 flex flex-col justify-between min-h-[320px] lg:min-h-[380px] overflow-hidden shadow-[0_24px_54px_-28px_rgba(18,20,23,0.45)] transition-transform duration-500 hover:-translate-y-0.5">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: 'radial-gradient(#B5A894 0.8px, transparent 0.8px)',
            backgroundSize: '22px 22px',
          }}
        />
        {/* Subtle warm ambient corner wash */}
        <div
          aria-hidden="true"
          className="absolute -top-20 -right-16 h-64 w-64 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #B85035 0%, transparent 72%)' }}
        />

        <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
          <span className="text-[12.5px] font-semibold tracking-[0.04em] text-[#F0E9DE]">
            Charge-Guard Architecture
          </span>
          <span className="text-[11px] font-medium text-[#E0A44B]">
            EV Management Platform
          </span>
        </div>

        <div className="relative z-10 my-6 flex-1 flex items-center justify-center">
          <svg
            viewBox="0 0 660 220"
            className="w-full h-auto max-w-[640px]"
            role="img"
            aria-label="Architecture diagram of Charge-Guard connecting Hardware API Routes, Node.js and Express.js backend, PostgreSQL database, Socket.IO real-time updates, and React interface"
          >
            <g stroke="#5B554D" strokeWidth="1.4" fill="none">
              <line x1="145" y1="110" x2="215" y2="110" />
              <line x1="385" y1="78" x2="460" y2="54" stroke="#B85035" />
              <line x1="385" y1="110" x2="460" y2="110" stroke="#74A082" />
              <line x1="385" y1="142" x2="460" y2="168" strokeDasharray="4 4" />
            </g>

            {/* Stations */}
            <g transform="translate(8, 62)">
              <rect width="137" height="96" rx="7" fill="#1A1D22" stroke="#3F3B36" />
              <text x="16" y="34" fill="#B5ABA0" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
                STATIONS
              </text>
              <text x="16" y="56" fill="#FBF8F3" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600">
                Hardware API
              </text>
              <text x="16" y="75" fill="#CFC7BC" fontFamily="Inter, sans-serif" fontSize="11">
                Charging Events
              </text>
            </g>

            {/* Backend */}
            <g transform="translate(215, 42)">
              <rect width="170" height="136" rx="7" fill="#1E2025" stroke="#B85035" strokeWidth="1.3" />
              <text x="18" y="30" fill="#E39782" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
                BACKEND &amp; DATA
              </text>
              <text x="18" y="55" fill="#FBF8F3" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="700">
                Node.js + Express
              </text>
              <line x1="18" y1="68" x2="152" y2="68" stroke="#3D3833" />
              <text x="18" y="88" fill="#E6DFD5" fontFamily="Inter, sans-serif" fontSize="11">
                PostgreSQL Database
              </text>
              <text x="18" y="106" fill="#E6DFD5" fontFamily="Inter, sans-serif" fontSize="11">
                Socket.IO Real-Time
              </text>
              <text x="18" y="124" fill="#E6DFD5" fontFamily="Inter, sans-serif" fontSize="11">
                Auth &amp; Role Access
              </text>
            </g>

            {/* React UI */}
            <g transform="translate(460, 26)">
              <rect width="192" height="54" rx="7" fill="#1A1D22" stroke="#B85035" strokeWidth="1.1" />
              <text x="16" y="23" fill="#E39782" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
                FRONTEND
              </text>
              <text x="16" y="42" fill="#FBF8F3" fontFamily="Inter, sans-serif" fontSize="12.5" fontWeight="600">
                React User &amp; Operator UI
              </text>
            </g>

            {/* Monitoring */}
            <g transform="translate(460, 88)">
              <rect width="192" height="50" rx="7" fill="#1A1D22" stroke="#74A082" strokeWidth="1.1" />
              <text x="16" y="21" fill="#9BC2A8" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
                MONITORING
              </text>
              <text x="16" y="38" fill="#F0E9DE" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="500">
                Energy, Faults &amp; Alerts
              </text>
            </g>

            {/* Roadmap */}
            <g transform="translate(460, 146)">
              <rect width="192" height="48" rx="7" fill="none" stroke="#6E655A" strokeDasharray="4 4" />
              <text x="16" y="20" fill="#B5ABA0" fontFamily="Inter, sans-serif" fontSize="9" fontWeight="600">
                IN PROGRESS
              </text>
              <text x="16" y="37" fill="#DED6CB" fontFamily="Inter, sans-serif" fontSize="11">
                Battery-Health &amp; Reporting
              </text>
            </g>
          </svg>
        </div>

        <p className="relative z-10 text-[11.5px] text-[#B5ABA0] pt-3 border-t border-white/10">
          Conceptual system architecture diagram
        </p>
      </div>
    );
  }

  if (type === 'finance-suite') {
    return (
      <div className="rounded-[10px] bg-gradient-to-br from-[#FBF0EC] to-[#F7ECE6] border border-[#ECCAC0] p-6 sm:p-7 flex flex-col justify-between min-h-[220px] transition-transform duration-300 hover:-translate-y-0.5">
        <span className="text-[11.5px] font-semibold text-[#B85035]">
          Financial Data Pipeline
        </span>

        <svg
          viewBox="0 0 420 112"
          className="w-full h-auto my-4"
          role="img"
          aria-label="Smart Finance Suite data flow diagram"
        >
          <g stroke="#D9A393" strokeWidth="1.5" fill="none">
            <line x1="112" y1="56" x2="152" y2="56" />
            <line x1="268" y1="56" x2="308" y2="56" />
          </g>
          <rect x="6" y="22" width="106" height="68" rx="7" fill="#FFFFFF" stroke="#EBC4B8" />
          <text x="18" y="50" fill="#B85035" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
            INPUTS
          </text>
          <text x="18" y="69" fill="#171614" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">
            Expenses &amp;
          </text>
          <text x="18" y="82" fill="#171614" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">
            Savings
          </text>

          <rect x="152" y="18" width="116" height="76" rx="7" fill="#B85035" />
          <text x="166" y="45" fill="#F9DED6" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
            PIPELINE
          </text>
          <text x="166" y="66" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="700">
            Real-Time
          </text>
          <text x="166" y="80" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="700">
            Aggregation
          </text>

          <rect x="308" y="22" width="106" height="68" rx="7" fill="#FFFFFF" stroke="#EBC4B8" />
          <text x="320" y="50" fill="#B85035" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
            OUTPUTS
          </text>
          <text x="320" y="69" fill="#171614" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">
            Live Budget
          </text>
          <text x="320" y="82" fill="#171614" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">
            Dashboards
          </text>
        </svg>

        <span className="text-[11.5px] text-[#736D63]">Conceptual overview</span>
      </div>
    );
  }

  return (
    <div className="rounded-[10px] bg-gradient-to-br from-[#FAF3E3] to-[#F5ECD7] border border-[#E8D4AE] p-6 sm:p-7 flex flex-col justify-between min-h-[220px] transition-transform duration-300 hover:-translate-y-0.5">
      <span className="text-[11.5px] font-semibold text-[#9B6514]">
        Power BI Dashboard Layout
      </span>

      <svg
        viewBox="0 0 420 112"
        className="w-full h-auto my-4"
        role="img"
        aria-label="Conceptual Power BI dashboard wireframe"
      >
        <rect x="6" y="8" width="94" height="24" rx="4" fill="#FFFFFF" stroke="#E5CF9E" />
        <rect x="110" y="8" width="94" height="24" rx="4" fill="#FFFFFF" stroke="#E5CF9E" />
        <rect x="214" y="8" width="94" height="24" rx="4" fill="#FFFFFF" stroke="#E5CF9E" />
        <rect x="318" y="8" width="96" height="24" rx="4" fill="#FFFFFF" stroke="#E5CF9E" />
        <line x1="18" y1="20" x2="64" y2="20" stroke="#B87A1E" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="122" y1="20" x2="176" y2="20" stroke="#B87A1E" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="226" y1="20" x2="270" y2="20" stroke="#B87A1E" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="330" y1="20" x2="380" y2="20" stroke="#B87A1E" strokeWidth="2.5" strokeLinecap="round" />

        <rect x="6" y="42" width="248" height="62" rx="5" fill="#FFFFFF" stroke="#E5CF9E" />
        <g fill="#B87A1E" opacity="0.82">
          <rect x="26" y="76" width="16" height="18" rx="2" />
          <rect x="58" y="64" width="16" height="30" rx="2" />
          <rect x="90" y="70" width="16" height="24" rx="2" />
          <rect x="122" y="54" width="16" height="40" rx="2" />
          <rect x="154" y="62" width="16" height="32" rx="2" />
          <rect x="186" y="52" width="16" height="42" rx="2" />
          <rect x="218" y="60" width="16" height="34" rx="2" />
        </g>

        <rect x="266" y="42" width="148" height="62" rx="5" fill="#FFFFFF" stroke="#E5CF9E" />
        <polyline
          points="282,88 310,74 338,80 366,60 398,66"
          fill="none"
          stroke="#B85035"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="366" cy="60" r="3" fill="#B85035" />
      </svg>

      <span className="text-[11.5px] text-[#736D63]">Conceptual overview</span>
    </div>
  );
}
