import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import HomeDashboard from './pages/home/HomeDashboard';
import IntakeHub from './pages/intake/IntakeHub';
import OpportunityHub from './pages/opportunity/OpportunityHub';
import ProjectHub from './pages/project/ProjectHub';
import FinanceHub from './pages/finance/FinanceHub';
import AftercareHub from './pages/aftercare/AftercareHub';
import TeamTabs from './pages/team/TeamTabs';
import KnowledgePage from './pages/knowledge/KnowledgePage';
import AdminPage from './pages/admin/AdminPage';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomeDashboard />} />
        <Route path="/bottleneck" element={<HomeDashboard />} />
        <Route path="/today" element={<HomeDashboard />} />
        <Route path="/alerts" element={<HomeDashboard />} />
        <Route path="/intake/*" element={<IntakeHub />} />
        <Route path="/opportunity/*" element={<OpportunityHub />} />
        <Route path="/project/*" element={<ProjectHub />} />
        <Route path="/finance/*" element={<FinanceHub />} />
        <Route path="/aftercare/*" element={<AftercareHub />} />
        <Route path="/team/:teamId" element={<TeamTabs />} />
        <Route path="/team" element={<TeamTabs />} />
        <Route path="/knowledge/*" element={<KnowledgePage />} />
        <Route path="/admin/*" element={<AdminPage />} />
      </Route>
    </Routes>
  );
}
