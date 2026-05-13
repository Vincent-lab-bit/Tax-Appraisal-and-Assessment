import { useState } from 'react';
import { Dashboard } from './components/Dashboard';

import { NewAssessment } from './components/NewAssessment';
import { AssessmentRoll } from './components/AssessmentRoll';

import { UserManagement } from './components/UserManagement';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentUser] = useState({
    name: 'Maria Santos',
    role: 'Assessor',
    avatar: 'MS'
  });

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;

      case 'new-assessment':
        return <NewAssessment />;
      case 'assessment-roll':
        return <AssessmentRoll />;

      case 'users':
        return <UserManagement />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        userRole={currentUser.role}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          currentUser={currentUser}
        />
        <main className="flex-1 overflow-y-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
