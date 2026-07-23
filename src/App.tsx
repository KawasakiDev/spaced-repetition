import { useState } from 'react';
import { loadQuestions } from './lib/questions';
import { useAssignments } from './lib/storage';
import { TodayPlan } from './components/TodayPlan';
import { QuestionManager } from './components/QuestionManager';
import './App.css';

type Tab = 'today' | 'manage';

function App() {
  const [tab, setTab] = useState<Tab>('today');
  const questions = loadQuestions();
  const { assignments, startQuestion, rescheduleQuestion, removeQuestion, setStageCompleted } =
    useAssignments();

  return (
    <div className="app">
      <nav className="tab-nav">
        <button
          type="button"
          className={tab === 'today' ? 'tab-button tab-button--active' : 'tab-button'}
          onClick={() => setTab('today')}
        >
          今日の学習
        </button>
        <button
          type="button"
          className={tab === 'manage' ? 'tab-button tab-button--active' : 'tab-button'}
          onClick={() => setTab('manage')}
        >
          問題管理
        </button>
      </nav>

      <main className="app-main">
        {tab === 'today' ? (
          <TodayPlan
            questions={questions}
            assignments={assignments}
            setStageCompleted={setStageCompleted}
          />
        ) : (
          <QuestionManager
            questions={questions}
            assignments={assignments}
            startQuestion={startQuestion}
            rescheduleQuestion={rescheduleQuestion}
            removeQuestion={removeQuestion}
          />
        )}
      </main>
    </div>
  );
}

export default App;
