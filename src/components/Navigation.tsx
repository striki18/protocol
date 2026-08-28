import type { Page } from '../types';

interface NavigationProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const navItems: { page: Page; label: string }[] = [
    { page: 'upload', label: 'Upload' },
    { page: 'ontology', label: 'Ontology' },
    { page: 'relationships', label: 'Relationships' },
    { page: 'questions', label: 'Questions' },
  ];

  return (
    <nav className="border-b border-gray-200 bg-white sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-8">
            <span className="text-xl font-semibold text-gray-900 tracking-tight">VETO</span>
            <div className="flex items-center gap-1 border border-gray-200 rounded-md p-1">
              {navItems.map(({ page, label }) => (
                <button
                  key={page}
                  onClick={() => onPageChange(page)}
                  className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                    currentPage === page
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}