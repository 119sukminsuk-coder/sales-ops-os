import { BookOpen, FileText, Layout } from 'lucide-react';

export default function KnowledgePage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Knowledge</h1>
        <p className="text-sm text-gray-500 mt-0.5">SOP / FAQ / 템플릿 관리</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: FileText, title: 'SOP', desc: '표준운영절차 문서', count: '12건', color: 'bg-blue-50 text-blue-700' },
          { icon: BookOpen, title: 'FAQ', desc: '자주 묻는 질문 모음', count: '24건', color: 'bg-green-50 text-green-700' },
          { icon: Layout, title: '템플릿', desc: '문서 양식 및 템플릿', count: '8건', color: 'bg-purple-50 text-purple-700' },
        ].map(item => (
          <div key={item.title} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md cursor-pointer transition-shadow">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${item.color}`}>
              <item.icon size={24} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
            <p className="text-sm text-gray-500 mb-3">{item.desc}</p>
            <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded">{item.count}</span>
          </div>
        ))}
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
        <p className="text-sm text-gray-500">2차 개발에서 문서 관리 시스템이 구현될 예정입니다.</p>
      </div>
    </div>
  );
}
