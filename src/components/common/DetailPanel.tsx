import { X } from 'lucide-react';

interface Step {
  label: string;
  status: 'done' | 'current' | 'pending';
}

interface DetailPanelProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  steps?: Step[];
  children: React.ReactNode;
}

export default function DetailPanel({ open, onClose, title, subtitle, steps, children }: DetailPanelProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" onClick={onClose} />
      <div className="relative w-full max-w-xl bg-white shadow-2xl overflow-y-auto animate-slide-in"
        style={{ borderLeft: '1px solid var(--border)' }}>
        {/* Header */}
        <div className="sticky top-0 bg-white z-10" style={{ borderBottom: '2px solid #e5e7eb' }}>
          <div className="px-5 py-3 flex items-start justify-between">
            <div>
              <h2 className="text-[16px] font-bold" style={{ color: '#0f172a' }}>{title}</h2>
              {subtitle && <p className="text-[11px] mt-0.5" style={{ color: '#94a3b8' }}>{subtitle}</p>}
            </div>
            <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors shrink-0 mt-0.5" style={{ color: '#64748b' }}>
              <X size={18} />
            </button>
          </div>
          {/* Process Step Bar */}
          {steps && steps.length > 0 && (
            <div className="px-5 pb-3 flex items-center gap-1">
              {steps.map((step, i) => (
                <div key={i} className="flex items-center flex-1 min-w-0">
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold whitespace-nowrap ${
                    step.status === 'done' ? 'bg-emerald-50 text-emerald-700' :
                    step.status === 'current' ? 'bg-indigo-100 text-indigo-700 ring-1 ring-indigo-300' :
                    'bg-gray-50 text-gray-400'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      step.status === 'done' ? 'bg-emerald-500' :
                      step.status === 'current' ? 'bg-indigo-500' :
                      'bg-gray-300'
                    }`} />
                    {step.label}
                  </div>
                  {i < steps.length - 1 && (
                    <span className="text-[10px] px-0.5" style={{ color: '#d1d5db' }}>→</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Content */}
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
