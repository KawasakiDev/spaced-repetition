import { useState } from 'react';
import { loadQuestions } from './lib/questions';
import { useAssignments } from './lib/storage';
import { TodayPlan } from './components/TodayPlan';
import { CalendarPlan } from './components/CalendarPlan';
import { QuestionManager } from './components/QuestionManager';
import './App.css';

type Tab = 'today' | 'calendar' | 'manage';

function App() {
  const [tab, setTab] = useState<Tab>('today');
  const questions = loadQuestions();
  const { assignments, assignStartDate, removeQuestion, setStageResult } = useAssignments();

  return (
    <div className="app">
      <nav className="sidebar">
        <div className="sidebar-title">暗記トレーナー</div>
        <button
          type="button"
          className={tab === 'today' ? 'nav-button nav-button--active' : 'nav-button'}
          onClick={() => setTab('today')}
        >
          今日の学習
        </button>
        <button
          type="button"
          className={tab === 'calendar' ? 'nav-button nav-button--active' : 'nav-button'}
          onClick={() => setTab('calendar')}
        >
          日ごとの問題
        </button>
        <button
          type="button"
          className={tab === 'manage' ? 'nav-button nav-button--active' : 'nav-button'}
          onClick={() => setTab('manage')}
        >
          問題管理
        </button>
      </nav>

      <main className="app-main">
        {tab === 'today' && (
          <TodayPlan
            questions={questions}
            assignments={assignments}
            setStageResult={setStageResult}
          />
        )}
        {tab === 'calendar' && (
          <CalendarPlan questions={questions} assignments={assignments} />
        )}
        {tab === 'manage' && (
          <QuestionManager
            questions={questions}
            assignments={assignments}
            assignStartDate={assignStartDate}
            removeQuestion={removeQuestion}
          />
        )}
      </main>
    </div>
  );
}

export default App;
