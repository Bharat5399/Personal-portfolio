/** Block diagram of the Smart Helmet: sensors feed the ESP32, which drives the relay and alerts. */
export default function HelmetDiagram({ className = "" }: { className?: string }) {
  const inputs = [
    { y: 42, label: "MQ-3 Alcohol" },
    { y: 92, label: "IR Helmet" },
    { y: 142, label: "MPU6050" },
    { y: 192, label: "GPS" },
  ];
  const outputs = [
    { y: 70, label: "Relay · Engine lock" },
    { y: 170, label: "GSM · SMS alert" },
  ];
  return (
    <svg viewBox="0 0 560 240" className={className} role="img" aria-label="Block diagram: MQ-3 alcohol sensor, IR helmet sensor, MPU6050 and GPS connect to an ESP32, which controls a relay for engine locking and a GSM module for SMS alerts.">
      <defs>
        <linearGradient id="hd-line" x1="0" x2="1">
          <stop offset="0" stopColor="#fbbf77" />
          <stop offset="1" stopColor="#38e1f5" />
        </linearGradient>
        <pattern id="hd-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(120,170,255,0.07)" />
        </pattern>
      </defs>
      <rect width="560" height="240" fill="#060a18" />
      <rect width="560" height="240" fill="url(#hd-grid)" />
      {inputs.map((s) => (
        <g key={s.label}>
          <rect x="18" y={s.y - 15} width="128" height="30" rx="8" fill="#0f1731" stroke="rgba(251,191,119,0.45)" />
          <text x="82" y={s.y + 4} textAnchor="middle" fontSize="12" fill="#e9eefb" fontFamily="JetBrains Mono, monospace">
            {s.label}
          </text>
          <path d={`M146 ${s.y} C 185 ${s.y}, 185 120, 222 120`} fill="none" stroke="url(#hd-line)" strokeWidth="1.5" className="flow-line" />
        </g>
      ))}
      <g>
        <rect x="222" y="78" width="116" height="84" rx="12" fill="#0a1024" stroke="#38e1f5" strokeWidth="1.5" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x={232 + i * 17} y="70" width="6" height="8" fill="#38e1f5" opacity="0.6" />
            <rect x={232 + i * 17} y="162" width="6" height="8" fill="#38e1f5" opacity="0.6" />
          </g>
        ))}
        <text x="280" y="116" textAnchor="middle" fontSize="17" fontWeight="700" fill="#e9eefb" fontFamily="Inter Tight Variable, sans-serif">
          ESP32
        </text>
        <text x="280" y="136" textAnchor="middle" fontSize="10.5" fill="#9da9c7" fontFamily="JetBrains Mono, monospace">
          safety logic
        </text>
      </g>
      {outputs.map((s) => (
        <g key={s.label}>
          <path d={`M338 120 C 370 120, 370 ${s.y}, 402 ${s.y}`} fill="none" stroke="url(#hd-line)" strokeWidth="1.5" className="flow-line" />
          <rect x="402" y={s.y - 17} width="142" height="34" rx="8" fill="#0f1731" stroke="rgba(56,225,245,0.5)" />
          <text x="473" y={s.y + 4} textAnchor="middle" fontSize="12" fill="#e9eefb" fontFamily="JetBrains Mono, monospace">
            {s.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
