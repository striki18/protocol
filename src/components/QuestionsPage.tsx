import { useEffect, useState, useMemo } from 'react';
import type { 
  QuestionRegistry, 
  QuestionDomain, 
  Question,
  PriorityQuestionRegistry,
  PriorityQuestion,
  PriorityQuestionCategory
} from '../types';

export function QuestionsPage() {
  const [masterRegistry, setMasterRegistry] = useState<QuestionRegistry | null>(null);
  const [priorityRegistry, setPriorityRegistry] = useState<PriorityQuestionRegistry | null>(null);
  const [viewMode, setViewMode] = useState<'priority' | 'master'>('priority');
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const [selectedPriorityCategory, setSelectedPriorityCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set());

  useEffect(() => {
    Promise.all([
      fetch('/data/question-registry.json').then((res) => res.json()),
      fetch('/data/priority-question-registry.json').then((res) => res.json())
    ])
      .then(([masterData, priorityData]) => {
        setMasterRegistry(masterData);
        setPriorityRegistry(priorityData);
      })
      .catch((err) => console.error('Failed to load question registries:', err));
  }, []);

  // Master registry computed values
  const masterDomains = useMemo(() => masterRegistry?.domains || [], [masterRegistry]);
  const masterTotalQuestions = useMemo(
    () => masterRegistry?.domains.reduce((sum, d) => sum + d.questions.length, 0) || 0,
    [masterRegistry]
  );

  const filteredMasterDomains = useMemo(() => {
    if (!masterRegistry) return [];
    return masterRegistry.domains
      .map((domain) => {
        if (!searchTerm) return domain;
        const matchingQuestions = domain.questions.filter(
          (q) =>
            q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
            q.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            q.id.toLowerCase().includes(searchTerm.toLowerCase())
        );
        return { ...domain, questions: matchingQuestions };
      })
      .filter((d) => d.questions.length > 0);
  }, [masterRegistry, searchTerm]);

  // Priority registry computed values
  const priorityCategories = useMemo(() => priorityRegistry?.categories || [], [priorityRegistry]);
  const priorityTotalQuestions = useMemo(() => priorityRegistry?.questions.length || 0, [priorityRegistry]);

  const filteredPriorityQuestions = useMemo(() => {
    if (!priorityRegistry) return [];
    let questions = priorityRegistry.questions;
    
    if (selectedPriorityCategory) {
      questions = questions.filter(q => q.category === selectedPriorityCategory);
    }
    
    if (searchTerm) {
      questions = questions.filter(
        (q) =>
          q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return questions;
  }, [priorityRegistry, selectedPriorityCategory, searchTerm]);

  const toggleQuestion = (questionId: string) => {
    setExpandedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }
      return next;
    });
  };

  const toggleDomain = (domainId: string) => {
    setSelectedDomain((prev) => (prev === domainId ? null : domainId));
  };

  if (!masterRegistry || !priorityRegistry) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-500">
        <p>Loading question registries...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Question System</h1>
            <p className="text-gray-600 mt-1">
              {viewMode === 'priority' 
                ? `Priority Questions — ${priorityCategories.length} categories, ${priorityTotalQuestions} questions`
                : `Master Question Registry — ${masterDomains.length} domains, ${masterTotalQuestions} questions`}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('priority')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                viewMode === 'priority'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Priority Questions
              <span className="ml-2 px-2 py-0.5 text-xs font-mono bg-white/20 rounded">
                {priorityTotalQuestions}
              </span>
            </button>
            <button
              onClick={() => setViewMode('master')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                viewMode === 'master'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Master Registry
              <span className="ml-2 px-2 py-0.5 text-xs font-mono bg-white/20 rounded">
                {masterTotalQuestions}
              </span>
            </button>
          </div>
        </div>
        
        {viewMode === 'priority' && (
          <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Priority Questions:</strong> High-value questions the user most urgently wants answered after uploading a contract/vendor document dump. 
              These are first-pass questions whose answers can later be derived from multiple detailed master questions/evidence.
            </p>
          </div>
        )}
        
        {viewMode === 'master' && (
          <div className="mt-4 p-4 bg-green-50 border border-green-100 rounded-lg">
            <p className="text-sm text-green-800">
              <strong>Master Question Registry:</strong> Comprehensive, exhaustive question set for detailed analysis. 
              One underlying determination/evidence set may answer multiple questions. Duplication/overlap is intentional and not a reason for deletion.
            </p>
          </div>
        )}
      </header>

      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="relative max-w-md flex-1">
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            aria-label="Search questions"
          />
          <svg className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {viewMode === 'priority' ? (
        <PriorityQuestionsView
          categories={priorityCategories}
          questions={filteredPriorityQuestions}
          selectedCategory={selectedPriorityCategory}
          onCategoryChange={setSelectedPriorityCategory}
          expandedQuestions={expandedQuestions}
          onToggleQuestion={toggleQuestion}
        />
      ) : (
        <MasterQuestionsView
          domains={filteredMasterDomains}
          selectedDomain={selectedDomain}
          onDomainChange={toggleDomain}
          expandedQuestions={expandedQuestions}
          onToggleQuestion={toggleQuestion}
          searchTerm={searchTerm}
        />
      )}
    </div>
  );
}

// ===== PRIORITY QUESTIONS VIEW =====

function PriorityQuestionsView({
  categories,
  questions,
  selectedCategory,
  onCategoryChange,
  expandedQuestions,
  onToggleQuestion,
}: {
  categories: PriorityQuestionCategory[];
  questions: PriorityQuestion[];
  selectedCategory: string | null;
  onCategoryChange: (cat: string | null) => void;
  expandedQuestions: Set<string>;
  onToggleQuestion: (id: string) => void;
}) {
  return (
    <div className="flex gap-8">
      <aside className="w-64 flex-shrink-0">
        <nav className="space-y-1" aria-label="Priority category navigation">
          <button
            onClick={() => onCategoryChange(null)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === null
                ? 'bg-blue-50 text-blue-700 border-l-2 border-blue-500'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span>All Categories</span>
              <span className="px-1.5 py-0.5 text-xs font-mono bg-gray-100 text-gray-600 rounded">
                {questions.length}
              </span>
            </div>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-blue-50 text-blue-700 border-l-2 border-blue-500'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{cat.name}</span>
                <span className="px-1.5 py-0.5 text-xs font-mono bg-gray-100 text-gray-600 rounded">
                  {categories.find(c => c.id === cat.id) && questions.filter(q => q.category === cat.id).length || 0}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5 truncate">{cat.description}</p>
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 min-w-0">
        <div className="space-y-4">
          {questions.map((question) => (
            <PriorityQuestionCard
              key={question.id}
              question={question}
              isExpanded={expandedQuestions.has(question.id)}
              onToggle={() => onToggleQuestion(question.id)}
              categories={categories}
            />
          ))}

          {questions.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <p>No priority questions match your filters.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function PriorityQuestionCard({
  question,
  isExpanded,
  onToggle,
  categories,
}: {
  question: PriorityQuestion;
  isExpanded: boolean;
  onToggle: () => void;
  categories: PriorityQuestionCategory[];
}) {
  const category = categories.find(c => c.id === question.category);
  
  return (
    <section className="border border-gray-200 rounded-lg bg-white overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
        aria-expanded={isExpanded}
      >
        <div className="flex-1 pr-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
              Priority {question.priority}
            </span>
            {category && (
              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
                {category.name}
              </span>
            )}
          </div>
          <p className="font-medium text-gray-900">{question.question}</p>
          <div className="flex flex-wrap gap-3 mt-1 text-xs text-gray-500">
            <span className="px-1.5 py-0.5 bg-gray-100 rounded font-mono text-gray-600">{question.id}</span>
            <span className="px-1.5 py-0.5 bg-gray-100 rounded font-mono text-gray-600">{question.determinationType}</span>
          </div>
        </div>
        <svg
          className={`h-5 w-5 text-gray-500 transition-transform flex-shrink-0 ${isExpanded ? 'rotate-90' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 bg-gray-50 border-t border-gray-200">
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="font-medium text-gray-700">Purpose</dt>
              <dd className="text-gray-600 mt-1">{question.description}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-700">Required Evidence</dt>
              <dd className="text-gray-600 mt-1">
                {question.requiredEvidence.length > 0 ? (
                  <ul className="list-disc list-inside space-y-0.5">
                    {question.requiredEvidence.map((ev, i) => (
                      <li key={i} className="font-mono">{ev}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-gray-400">—</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-gray-700">Possible Evidence Sources</dt>
              <dd className="text-gray-600 mt-1">
                {question.possibleEvidenceSources.length > 0 ? (
                  <ul className="list-disc list-inside space-y-0.5">
                    {question.possibleEvidenceSources.map((src, i) => (
                      <li key={i} className="font-mono">{src}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-gray-400">—</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-gray-700">Determination Type</dt>
              <dd className="text-gray-600 mt-1 font-mono">{question.determinationType}</dd>
            </div>
            {question.relatedMasterQuestionIds.length > 0 && (
              <div>
                <dt className="font-medium text-gray-700">Related Master Questions</dt>
                <dd className="text-gray-600 mt-1">
                  <ul className="list-disc list-inside space-y-0.5">
                    {question.relatedMasterQuestionIds.map((id, i) => (
                      <li key={i} className="font-mono text-blue-600 hover:underline cursor-pointer">{id}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
            {question.consequenceCategories && question.consequenceCategories.length > 0 && (
              <div>
                <dt className="font-medium text-gray-700">Consequence Categories</dt>
                <dd className="text-gray-600 mt-1">
                  <ul className="list-disc list-inside space-y-0.5">
                    {question.consequenceCategories.map((cc, i) => (
                      <li key={i} className="font-mono">{cc}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
            {question.ambiguityHandling && (
              <div>
                <dt className="font-medium text-gray-700">Ambiguity Handling</dt>
                <dd className="text-gray-600 mt-1">{question.ambiguityHandling}</dd>
              </div>
            )}
            {question.userAction && (
              <div>
                <dt className="font-medium text-gray-700">User Action</dt>
                <dd className="text-gray-600 mt-1">{question.userAction}</dd>
              </div>
            )}
          </dl>
        </div>
      )}
    </section>
  );
}

// ===== MASTER QUESTIONS VIEW (existing functionality preserved) =====

function MasterQuestionsView({
  domains,
  selectedDomain,
  onDomainChange,
  expandedQuestions,
  onToggleQuestion,
  searchTerm,
}: {
  domains: QuestionDomain[];
  selectedDomain: string | null;
  onDomainChange: (domainId: string) => void;
  expandedQuestions: Set<string>;
  onToggleQuestion: (id: string) => void;
  searchTerm: string;
}) {
  return (
    <div className="flex gap-8">
      <aside className="w-64 flex-shrink-0">
        <nav className="space-y-1" aria-label="Domain navigation">
          {domains.map((domain) => (
            <DomainNavItem
              key={domain.id}
              domain={domain}
              isSelected={selectedDomain === domain.id}
              onClick={() => onDomainChange(domain.id)}
            />
          ))}
        </nav>
      </aside>

      <main className="flex-1 min-w-0">
        {selectedDomain ? (
          <DomainDetailView
            domain={domains.find((d) => d.id === selectedDomain)!}
            expandedQuestions={expandedQuestions}
            onToggleQuestion={onToggleQuestion}
            onBack={() => onDomainChange('')}
          />
        ) : (
          <DomainListView
            domains={domains}
            expandedQuestions={expandedQuestions}
            onToggleQuestion={onToggleQuestion}
            searchTerm={searchTerm}
          />
        )}
      </main>
    </div>
  );
}

function DomainNavItem({
  domain,
  isSelected,
  onClick,
}: {
  domain: QuestionDomain;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
        isSelected
          ? 'bg-green-50 text-green-700 border-l-2 border-green-500'
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
      }`}
    >
      <div className="flex items-center justify-between">
        <span>{domain.name}</span>
        <span className="px-1.5 py-0.5 text-xs font-mono bg-gray-100 text-gray-600 rounded">
          {domain.questions.length}
        </span>
      </div>
      <p className="text-xs text-gray-500 mt-0.5 truncate">{domain.description}</p>
    </button>
  );
}

function DomainListView({
  domains,
  expandedQuestions,
  onToggleQuestion,
  searchTerm,
}: {
  domains: QuestionDomain[];
  expandedQuestions: Set<string>;
  onToggleQuestion: (id: string) => void;
  searchTerm: string;
}) {
  return (
    <div className="space-y-4">
      {domains.map((domain) => (
        <DomainCard
          key={domain.id}
          domain={domain}
          expandedQuestions={expandedQuestions}
          onToggleQuestion={onToggleQuestion}
        />
      ))}

      {domains.length === 0 && searchTerm && (
        <div className="text-center py-12 text-gray-500">
          <p>No questions match the search term</p>
        </div>
      )}
    </div>
  );
}

function DomainCard({
  domain,
  expandedQuestions,
  onToggleQuestion,
}: {
  domain: QuestionDomain;
  expandedQuestions: Set<string>;
  onToggleQuestion: (id: string) => void;
}) {
  return (
    <section className="border border-gray-200 rounded-lg bg-white overflow-hidden">
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
        <h2 className="text-base font-medium text-gray-900">{domain.name}</h2>
        <p className="text-sm text-gray-600">{domain.description}</p>
        <p className="text-xs text-gray-500 mt-0.5">{domain.questions.length} questions</p>
      </div>
      <div className="divide-y divide-gray-200">
        {domain.questions.map((question) => (
          <QuestionRow
            key={question.id}
            question={question}
            isExpanded={expandedQuestions.has(question.id)}
            onToggle={() => onToggleQuestion(question.id)}
          />
        ))}
      </div>
    </section>
  );
}

function DomainDetailView({
  domain,
  expandedQuestions,
  onToggleQuestion,
  onBack,
}: {
  domain: QuestionDomain;
  expandedQuestions: Set<string>;
  onToggleQuestion: (id: string) => void;
  onBack: () => void;
}) {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to domains
        </button>
        <div className="flex gap-2">
          <button
            onClick={() => domain.questions.forEach((q) => onToggleQuestion(q.id))}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded hover:bg-gray-50"
          >
            Expand All
          </button>
          <button
            onClick={() => domain.questions.forEach((q) => onToggleQuestion(q.id))}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded hover:bg-gray-50"
          >
            Collapse All
          </button>
        </div>
      </div>

      <div className="border border-gray-200 rounded-lg bg-white overflow-hidden">
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">{domain.name}</h2>
          <p className="text-sm text-gray-600">{domain.description}</p>
        </div>
        <div className="divide-y divide-gray-200">
          {domain.questions.map((question) => (
            <QuestionRow
              key={question.id}
              question={question}
              isExpanded={expandedQuestions.has(question.id)}
              onToggle={() => onToggleQuestion(question.id)}
              showDomain={false}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function QuestionRow({
  question,
  isExpanded,
  onToggle,
  showDomain = true,
}: {
  question: Question;
  isExpanded: boolean;
  onToggle: () => void;
  showDomain?: boolean;
}) {
  return (
    <div className="bg-white">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
        aria-expanded={isExpanded}
      >
        <div className="flex-1 pr-4">
          <p className="font-medium text-gray-900">{question.question}</p>
          <div className="flex flex-wrap gap-3 mt-1 text-xs text-gray-500">
            {showDomain && (
              <span className="px-1.5 py-0.5 bg-gray-100 rounded font-medium text-gray-700">
                {question.domain}
              </span>
            )}
            <span className="px-1.5 py-0.5 bg-gray-100 rounded font-mono text-gray-600">{question.id}</span>
            <span className="px-1.5 py-0.5 bg-gray-100 rounded font-mono text-gray-600">{question.determinationType}</span>
          </div>
        </div>
        <svg
          className={`h-5 w-5 text-gray-500 transition-transform flex-shrink-0 ${isExpanded ? 'rotate-90' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 bg-gray-50 border-t border-gray-200">
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="font-medium text-gray-700">Description</dt>
              <dd className="text-gray-600 mt-1">{question.description}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-700">Required Evidence</dt>
              <dd className="text-gray-600 mt-1">
                {question.requiredEvidence.length > 0 ? (
                  <ul className="list-disc list-inside space-y-0.5">
                    {question.requiredEvidence.map((ev, i) => (
                      <li key={i} className="font-mono">{ev}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-gray-400">—</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-gray-700">Conflict Checks</dt>
              <dd className="text-gray-600 mt-1">
                {question.conflictChecks.length > 0 ? (
                  <ul className="list-disc list-inside space-y-0.5">
                    {question.conflictChecks.map((cc, i) => (
                      <li key={i} className="font-mono">{cc}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-gray-400">—</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-gray-700">Determination Type</dt>
              <dd className="text-gray-600 mt-1 font-mono">{question.determinationType}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-700">Status</dt>
              <dd className="text-gray-600 mt-1">
                <span className="px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-700 rounded">
                  {question.status}
                </span>
              </dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}



