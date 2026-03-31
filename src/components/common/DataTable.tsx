import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

export interface Column<T> {
  key: string;
  label: string;
  width?: string;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (item: T) => void;
  emptyMessage?: string;
}

export default function DataTable<T extends { id: string }>({ columns, data, onRowClick, emptyMessage = '데이터가 없습니다.' }: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string>('');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sorted = sortKey
    ? [...data].sort((a, b) => {
        const av = (a as any)[sortKey];
        const bv = (b as any)[sortKey];
        const cmp = typeof av === 'string' ? av.localeCompare(bv) : (av > bv ? 1 : -1);
        return sortDir === 'asc' ? cmp : -cmp;
      })
    : data;

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr style={{ background: '#fafbfc', borderBottom: '2px solid #e5e7eb' }}>
            {columns.map(col => (
              <th
                key={col.key}
                className={`text-left px-3 py-2 text-[11px] font-semibold tracking-wide select-none ${col.sortable ? 'cursor-pointer' : ''}`}
                style={{ color: '#64748b', width: col.width || undefined }}
                onClick={col.sortable ? () => handleSort(col.key) : undefined}
              >
                <span className="flex items-center gap-1 uppercase">
                  {col.label}
                  {col.sortable && sortKey === col.key && (
                    sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-center py-16" style={{ color: '#94a3b8' }}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sorted.map((item, idx) => (
              <tr
                key={item.id}
                className={`transition-colors ${onRowClick ? 'cursor-pointer' : ''}`}
                style={{ borderBottom: '1px solid #f0f1f3' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#f8fafc')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map(col => (
                  <td key={col.key} className="px-3 py-2 text-[12.5px]" style={{ color: '#334155' }}>
                    {col.render ? col.render(item) : (item as any)[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      {sorted.length > 0 && (
        <div className="px-3 py-2 text-[11px] flex justify-between" style={{ color: '#94a3b8', borderTop: '1px solid #f0f1f3' }}>
          <span>총 {sorted.length}건</span>
        </div>
      )}
    </div>
  );
}
