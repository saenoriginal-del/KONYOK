@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: 'Prompt', 'Inter', sans-serif;
  background-color: #0b0d11;
  color: #f8fafc;
  -webkit-tap-highlight-color: transparent;
}
.map-grid-bg {
  background-color: #0d1016;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 32px 32px;
}
@keyframes radarPing {
  0% { transform: scale(0.35); opacity: 0.9; }
  100% { transform: scale(2.6); opacity: 0; }
}
.radar-ring-1 { animation: radarPing 2s cubic-bezier(0, 0, 0.2, 1) infinite; }
.radar-ring-2 { animation: radarPing 2s cubic-bezier(0, 0, 0.2, 1) infinite 0.65s; }
.radar-ring-3 { animation: radarPing 2s cubic-bezier(0, 0, 0.2, 1) infinite 1.3s; }
@keyframes dashFlow { to { stroke-dashoffset: -28; } }
.route-dash { stroke-dasharray: 8 6; animation: dashFlow 1.4s linear infinite; }
@keyframes floatSoft {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-4px); }
}
.float-1 { animation: floatSoft 4s ease-in-out infinite; }
.float-2 { animation: floatSoft 4.8s ease-in-out infinite 0.5s; }
.float-3 { animation: floatSoft 5.2s ease-in-out infinite 1s; }
input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 22px; height: 22px;
  border-radius: 9999px;
  background: #10b981;
  border: 3px solid #ffffff;
  cursor: pointer;
  box-shadow: 0 0 12px rgba(16, 185, 129, 0.6);
}
input[type="range"]::-moz-range-thumb {
  width: 22px; height: 22px;
  border-radius: 9999px;
  background: #10b981;
  border: 3px solid #ffffff;
  cursor: pointer;
  box-shadow: 0 0 12px rgba(16, 185, 129, 0.6);
}
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
@keyframes slideDownBanner {
  from { transform: translateY(-16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
.banner-animate { animation: slideDownBanner 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
@media print {
  body * { visibility: hidden; }
  #receipt-printable, #receipt-printable * { visibility: visible; }
  #receipt-printable {
    position: fixed; left: 0; top: 0; width: 100%;
    background: #ffffff !important; color: #000000 !important;
    border: none !important; box-shadow: none !important;
  }
}
