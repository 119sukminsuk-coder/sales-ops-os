import { Settings, Users, Activity, Database } from 'lucide-react';

export default function AdminPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Admin</h1>
        <p className="text-sm text-gray-500 mt-0.5">시스템 관리 및 설정</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: Database, title: '상태값 관리', desc: '건/현장/정산/사후관리 상태값 정의 및 관리' },
          { icon: Users, title: '사용자/권한 구조', desc: '팀별 사용자 관리 및 권한 설정' },
          { icon: Activity, title: '로그/설정', desc: '시스템 로그 조회 및 환경 설정' },
        ].map(item => (
          <div key={item.title} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md cursor-pointer transition-shadow">
            <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center mb-4 text-gray-600">
              <item.icon size={24} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
            <p className="text-sm text-gray-500">{item.desc}</p>
          </div>
        ))}
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
        <p className="text-sm text-gray-500">2차 개발에서 관리 기능이 구현될 예정입니다.</p>
      </div>
    </div>
  );
}
