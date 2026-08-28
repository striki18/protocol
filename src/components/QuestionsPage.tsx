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
      <div className="veto-empty">
        <svg className="veto-empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        <p className="veto-empty-title">Loading question registries...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <header className="veto-page-header">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="veto-page-title">Question System</h1>
            <p className="veto-page-description">
              {viewMode === 'priority' 
                ? `Priority Questions — ${priorityCategories.length} categories, ${priorityTotalQuestions} questions`
                : `Master Question Registry — ${masterDomains.length} domains, ${masterTotalQuestions} questions`}
            </p>
          </div>
          <div className="veto-tabs" role="tablist">
            <button
              onClick={() => setViewMode('priority')}
              className={`veto-tab ${viewMode === 'priority' ? 'veto-tab-active' : 'veto-tab-inactive'}`}
              role="tab"
              aria-selected={viewMode === 'priority'}
            >
              Priority Questions
              <span className="ml-2 veto-badge veto-badge-primary">{priorityTotalQuestions}</span>
            </button>
            <button
              onClick={() => setViewMode('master')}
              className={`veto-tab ${viewMode === 'master' ? 'veto-tab-active' : 'veto-tab-inactive'}`}
              role="tab"
              aria-selected={viewMode === 'master'}
            >
              Master Registry
              <span className="ml-2 veto-badge veto-badge-primary">{masterTotalQuestions}</span>
            </button>
          </div>
        </div>
        
        {viewMode === 'priority' && (
          <div className="veto-panel border-veto-accent/30 bg-veto-accent-light/10">
            <p className="text-sm text-veto-accent-text">
              <strong>Priority Questions:</strong> High-value questions the user most urgently wants answered after uploading a contract/vendor document dump. 
              These are first-pass questions whose answers can later be derived from multiple detailed master questions/evidence.
            </p>
          </div>
        )}
        
        {viewMode === 'master' && (
          <div className="veto-panel border-veto-success/30 bg-veto-success-bg/10">
            <p className="text-sm text-veto-success">
              <strong>Master Question Registry:</strong> Comprehensive, exhaustive question set for detailed analysis. 
              One underlying determination/evidence set may answer multiple questions. Duplication/overlap is intentional and not a reason for deletion.
            </p>
          </div>
        )}
      </header>

      {/* Toolbar */}
      <div className="veto-section-header flex-wrap">
        <div className="relative max-w-md flex-1 min-w-[250px]">
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="veto-input pr-10"
            aria-label="Search questions"
          />
          <svg className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-veto-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
    <div className="veto-panel overflow-hidden">
      <div className="flex">
        <aside className="w-64 flex-shrink-0 border-r border-veto-border bg-veto-bg-elevated/50">
          <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-200px)]" aria-label="Priority category navigation">
            <button
              onClick={() => onCategoryChange(null)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedCategory === null
                  ? 'bg-veto-bg-panel text-veto-accent border-l-2 border-veto-accent'
                  : 'text-veto-text-secondary hover:text-veto-text-primary hover:bg-veto-bg-hover'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>All Categories</span>
                <span className="veto-badge veto-badge-neutral">{questions.length}</span>
              </div>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-veto-bg-panel text-veto-accent border-l-2 border-veto-accent'
                    : 'text-veto-text-secondary hover:text-veto-text-primary hover:bg-veto-bg-hover'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{cat.name}</span>
                  <span className="veto-badge veto-badge-neutral">
                    {questions.filter(q => q.category === cat.id).length}
                  </span>
                </div>
                <p className="text-xs text-veto-text-muted mt-0.5 truncate">{cat.description}</p>
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 min-w-0 overflow-y-auto max-h-[calc(100vh-200px)] p-4">
          <div className="space-y-3">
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
              <div className="veto-empty">
                <svg className="veto-empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="veto-empty-title">No matches found</p>
                <p className="veto-empty-description">No priority questions match your filters.</p>
              </div>
            )}
          </div>
        </main>
      </div>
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
    <section className="veto-panel overflow-hidden animate-in">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-start justify-between text-left veto-tree-node gap-4"
        aria-expanded={isExpanded}
      >
        <div className="flex-1 pr-4 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="veto-badge veto-badge-primary">Priority {question.priority}</span>
            {category && (
              <span className="veto-badge veto-badge-neutral">{category.name}</span>
            )}
          </div>
          <p className="font-medium text-veto-text-primary">{question.question}</p>
          <div className="flex flex-wrap gap-2 mt-1 text-xs">
            <span className="veto-badge veto-badge-neutral">{question.id}</span>
            <span className="veto-badge veto-badge-neutral">{question.determinationType}</span>
          </div>
        </div>
        <svg
          className={`veto-tree-expand w-5 h-5 ${isExpanded ? 'rotate-90' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 border-t border-veto-border bg-veto-bg-elevated/30 animate-fade-in">
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="font-medium text-veto-text-primary">Purpose</dt>
              <dd className="text-veto-text-secondary mt-1">{question.description}</dd>
            </div>
            <div>
              <dt className="font-medium text-veto-text-primary">Required Evidence</dt>
              <dd className="text-veto-text-secondary mt-1">
                {question.requiredEvidence.length > 0 ? (
                  <ul className="list-disc list-inside space-y-0.5 font-mono text-xs">
                    {question.requiredEvidence.map((ev, i) => (
                      <li key={i}>{ev}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-veto-text-muted">—</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-veto-text-primary">Possible Evidence Sources</dt>
              <dd className="text-veto-text-secondary mt-1">
                {question.possibleEvidenceSources.length > 0 ? (
                  <ul className="list-disc list-inside space-y-0.5 font-mono text-xs">
                    {question.possibleEvidenceSources.map((src, i) => (
                      <li key={i}>{src}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-veto-text-muted">—</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-veto-text-primary">Determination Type</dt>
              <dd className="text-veto-text-secondary mt-1 font-mono text-xs">{question.determinationType}</dd>
            </div>
            {question.relatedMasterQuestionIds.length > 0 && (
              <div>
                <dt className="font-medium text-veto-text-primary">Related Master Questions</dt>
                <dd className="text-veto-text-secondary mt-1">
                  <ul className="list-disc list-inside space-y-0.5 font-mono text-xs text-veto-accent">
                    {question.relatedMasterQuestionIds.map((id, i) => (
                      <li key={i}>{id}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
            {question.consequenceCategories && question.consequenceCategories.length > 0 && (
              <div>
                <dt className="font-medium text-veto-text-primary">Consequence Categories</dt>
                <dd className="text-veto-text-secondary mt-1">
                  <ul className="list-disc list-inside space-y-0.5 font-mono text-xs">
                    {question.consequenceCategories.map((cc, i) => (
                      <li key={i}>{cc}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
            {question.ambiguityHandling && (
              <div>
                <dt className="font-medium text-veto-text-primary">Ambiguity Handling</dt>
                <dd className="text-veto-text-secondary mt-1">{question.ambiguityHandling}</dd>
              </div>
            )}
            {question.userAction && (
              <div>
                <dt className="font-medium text-veto-text-primary">User Action</dt>
                <dd className="text-veto-text-secondary mt-1">{question.userAction}</dd>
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
    <div className="veto-panel overflow-hidden">
      <div className="flex">
        <aside className="w-64 flex-shrink-0 border-r border-veto-border bg-veto-bg-elevated/50">
          <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-200px)]" aria-label="Domain navigation">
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

        <main className="flex-1 min-w-0 overflow-y-auto max-h-[calc(100vh-200px)] p-4">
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
      className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isSelected
          ? 'bg-veto-bg-panel text-veto-success border-l-2 border-veto-success'
          : 'text-veto-text-secondary hover:text-veto-text-primary hover:bg-veto-bg-hover'
      }`}
    >
      <div className="flex items-center justify-between">
        <span>{domain.name}</span>
        <span className="veto-badge veto-badge-neutral">{domain.questions.length}</span>
      </div>
      <p className="text-xs text-veto-text-muted mt-0.5 truncate">{domain.description}</p>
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
    <div className="space-y-3">
      {domains.map((domain) => (
        <DomainCard
          key={domain.id}
          domain={domain}
          expandedQuestions={expandedQuestions}
          onToggleQuestion={onToggleQuestion}
        />
      ))}

      {domains.length === 0 && searchTerm && (
        <div className="veto-empty">
          <svg className="veto-empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="veto-empty-title">No matches found</p>
          <p className="veto-empty-description">No questions match the search term</p>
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
    <section className="veto-panel overflow-hidden animate-in">
      <div className="px-4 py-3 bg-veto-bg-elevated border-b border-veto-border">
        <h2 className="text-base font-medium text-veto-text-primary">{domain.name}</h2>
        <p className="text-sm text-veto-text-secondary">{domain.description}</p>
        <p className="text-xs text-veto-text-muted mt-0.5">{domain.questions.length} questions</p>
      </div>
      <div className="divide-y divide-veto-border/50">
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
      <div className="mb-4 flex items-center justify-between">
        <button
          onClick={onBack}
          className="veto-btn-ghost veto-btn-sm text-veto-text-muted hover:text-veto-text-primary flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to domains
        </button>
        <div className="veto-tabs">
          <button
            onClick={() => domain.questions.forEach((q) => onToggleQuestion(q.id))}
            className="veto-tab veto-tab-inactive"
          >
            Expand All
          </button>
          <button
            onClick={() => domain.questions.forEach((q) => onToggleQuestion(q.id))}
            className="veto-tab veto-tab-inactive"
          >
            Collapse All
          </button>
        </div>
      </div>

      <div className="veto-panel overflow-hidden">
        <div className="px-4 py-3 bg-veto-bg-elevated border-b border-veto-border">
          <h2 className="text-lg font-medium text-veto-text-primary">{domain.name}</h2>
          <p className="text-sm text-veto-text-secondary">{domain.description}</p>
        </div>
        <div className="divide-y divide-veto-border/50">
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
    <div className="veto-panel animate-in">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-start justify-between text-left veto-tree-node gap-4"
        aria-expanded={isExpanded}
      >
        <div className="flex-1 pr-4 min-w-0">
          <p className="font-medium text-veto-text-primary">{question.question}</p>
          <div className="flex flex-wrap gap-2 mt-1 text-xs">
            {showDomain && (
              <span className="veto-badge veto-badge-neutral">{question.domain}</span>
            )}
            <span className="veto-badge veto-badge-neutral">{question.id}</span>
            <span className="veto-badge veto-badge-neutral">{question.determinationType}</span>
          </div>
        </div>
        <svg
          className={`veto-tree-expand w-5 h-5 ${isExpanded ? 'rotate-90' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 border-t border-veto-border bg-veto-bg-elevated/30 animate-fade-in">
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="font-medium text-veto-text-primary">Description</dt>
              <dd className="text-veto-text-secondary mt-1">{question.description}</dd>
            </div>
            <div>
              <dt className="font-medium text-veto-text-primary">Required Evidence</dt>
              <dd className="text-veto-text-secondary mt-1">
                {question.requiredEvidence.length > 0 ? (
                  <ul className="list-disc list-inside space-y-0.5 font-mono text-xs">
                    {question.requiredEvidence.map((ev, i) => (
                      <li key={i}>{ev}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-veto-text-muted">—</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-veto-text-primary">Conflict Checks</dt>
              <dd className="text-veto-text-secondary mt-1">
                {question.conflictChecks.length > 0 ? (
                  <ul className="list-disc list-inside space-y-0.5 font-mono text-xs">
                    {question.conflictChecks.map((cc, i) => (
                      <li key={i}>{cc}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-veto-text-muted">—</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-veto-text-primary">Determination Type</dt>
              <dd className="text-veto-text-secondary mt-1 font-mono text-xs">{question.determinationType}</dd>
            </div>
            <div>
              <dt className="font-medium text-veto-text-primary">Status</dt>
              <dd className="text-veto-text-secondary mt-1">
                <span className="veto-badge veto-badge-neutral">{question.status}</span>
              </dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}