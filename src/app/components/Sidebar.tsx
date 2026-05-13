import { LayoutDashboard, FolderOpen, FileEdit, Database, Users, Settings, LogOut } from 'lucide-react';

import Logo from '../imports/Logo';

interface SidebarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  userRole: string;
}

export function Sidebar({ currentPage, setCurrentPage, isOpen, userRole }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Admin', 'Assessor', 'Treasurer'] },

    { id: 'new-assessment', label: 'New Assessment', icon: FileEdit, roles: ['Admin', 'Assessor'] },
    { id: 'assessment-roll', label: 'Assessment Roll', icon: Database, roles: ['Admin', 'Assessor', 'Treasurer'] },

    { id: 'users', label: 'User Management', icon: Users, roles: ['Admin'] },
  ];

  const filteredMenuItems = menuItems.filter(item => item.roles.includes(userRole));

  return (
    <aside className={`bg-green-900 text-white transition-all duration-300 ${isOpen ? 'w-64' : 'w-0 md:w-20'} overflow-hidden flex flex-col`}>
      <div className="p-6 flex-1">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
            <Logo />
          </div>
          {isOpen && (
            <div>
              <div className="text-xl">Magarao Office</div>
              <div className="text-sm text-green-300">Tax & Fees</div>
            </div>
          )}
        </div>
        
        <nav className="space-y-2">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentPage === item.id
                    ? 'bg-green-800 text-white'
                    : 'text-green-100 hover:bg-green-800/50'
                }`}
              >
                <Icon className="w-5 h-5" />
                {isOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-6 border-t border-green-800 space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-green-100 hover:bg-green-800/50 transition-colors">
          <Settings className="w-5 h-5" />
          {isOpen && <span>Settings</span>}
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-green-100 hover:bg-green-800/50 transition-colors">
          <LogOut className="w-5 h-5" />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}