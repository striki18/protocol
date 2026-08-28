import { useState } from 'react';
import type { Page, DocumentRecord } from './types';
import { Navigation } from './components/Navigation';
import { UploadPage } from './components/UploadPage';
import { OntologyPage } from './components/OntologyPage';
import { RelationshipsPage } from './components/RelationshipsPage';
import { QuestionsPage } from './components/QuestionsPage';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('upload');
  const [, setDocuments] = useState<DocumentRecord[]>([]);

  const renderPage = () => {
    switch (currentPage) {
      case 'upload':
        return <UploadPage onDocumentsChange={setDocuments} />;
      case 'ontology':
        return <OntologyPage />;
      case 'relationships':
        return <RelationshipsPage />;
      case 'questions':
        return <QuestionsPage />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-veto-bg">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="ml-64 min-h-screen transition-all duration-normal" id="main-content">
        <div className="p-6 max-w-7xl mx-auto">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;