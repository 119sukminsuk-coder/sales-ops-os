import { TEAM_COLORS } from '@/data/constants/statuses';

interface TeamBadgeProps {
  team: string;
}

export default function TeamBadge({ team }: TeamBadgeProps) {
  const color = TEAM_COLORS[team] || 'bg-gray-50 text-gray-700 border-gray-200';
  return (
    <span className={`inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded border whitespace-nowrap ${color}`}>
      {team}
    </span>
  );
}
