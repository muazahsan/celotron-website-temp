export function MonitorBar() {
  return (
    <div className="bg-[var(--bg-instrument)] text-[#38bdf8] border-b border-slate-900 py-2 px-4 font-mono text-[10px] sm:text-[11px] tracking-wide overflow-x-auto whitespace-nowrap">
      <div className="max-w-[1400px] mx-auto flex gap-8 items-center justify-between">
        <div className="flex gap-6">
          <span>[TELEMETRY ACTIVE]: ISO-14644 CLASS 100</span>
          <span>
            TEMP: <span className="text-white">21.2°C ± 0.1</span>
          </span>
          <span>
            HUMIDITY: <span className="text-white">42.5% RH</span>
          </span>
          <span>
            PARTICLE COUNT ≥0.5μm:{" "}
            <span className="text-emerald-400 font-bold">0.0 / m³</span>
          </span>
        </div>
        <div className="flex gap-4">
          <span>REGULATORY GATEWAY: CDSCO/GMP-COMPLIANT</span>
          <span>LOCATION: Chennai, TN, IN</span>
        </div>
      </div>
    </div>
  );
}
