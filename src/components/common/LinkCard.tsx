import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface LinkCardProps {
  label: string;
  targetId: string;
  targetType: string;
  targetPath: string;
}

export default function LinkCard({ label, targetId, targetType, targetPath }: LinkCardProps) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(targetPath)}
      className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200"
    >
      <span className="font-medium">{targetType}:</span>
      <span>{label}</span>
      <span className="text-xs text-blue-500">({targetId})</span>
      <ArrowRight size={14} />
    </button>
  );
}
