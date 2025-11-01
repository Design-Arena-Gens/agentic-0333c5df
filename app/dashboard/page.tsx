'use client';

import { useState } from 'react';
import { Brain, BookOpen, Trophy, TrendingUp, ArrowLeft, Play, CheckCircle, XCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';

type WorksheetType = 'logic' | 'science' | 'math' | 'writing' | 'history' | 'debate';

interface Worksheet {
  id: string;
  title: string;
  type: WorksheetType;
  grade: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimatedTime: string;
  skillsFocus: string[];
}

const worksheets: Worksheet[] = [
  {
    id: '1',
    title: 'Syllogism Solver',
    type: 'logic',
    grade: 'Grades 5-7',
    difficulty: 'Medium',
    estimatedTime: '15 min',
    skillsFocus: ['Logical Reasoning', 'Deduction', 'Pattern Recognition']
  },
  {
    id: '2',
    title: 'Hypothesis Testing Lab',
    type: 'science',
    grade: 'Grades 6-8',
    difficulty: 'Hard',
    estimatedTime: '25 min',
    skillsFocus: ['Scientific Method', 'Analysis', 'Evidence Evaluation']
  },
  {
    id: '3',
    title: 'Real-World Math Problems',
    type: 'math',
    grade: 'Grades 4-6',
    difficulty: 'Medium',
    estimatedTime: '20 min',
    skillsFocus: ['Problem Solving', 'Application', 'Critical Analysis']
  },
  {
    id: '4',
    title: 'Persuasive Writing Challenge',
    type: 'writing',
    grade: 'Grades 7-9',
    difficulty: 'Hard',
    estimatedTime: '30 min',
    skillsFocus: ['Argumentation', 'Evidence Support', 'Rhetoric']
  },
  {
    id: '5',
    title: 'Historical Source Analysis',
    type: 'history',
    grade: 'Grades 8-10',
    difficulty: 'Hard',
    estimatedTime: '25 min',
    skillsFocus: ['Source Criticism', 'Context Analysis', 'Bias Detection']
  },
  {
    id: '6',
    title: 'Debate Prep: Both Sides',
    type: 'debate',
    grade: 'Grades 9-12',
    difficulty: 'Hard',
    estimatedTime: '35 min',
    skillsFocus: ['Multiple Perspectives', 'Argumentation', 'Evidence Gathering']
  }
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'worksheets' | 'progress'>('overview');
  const [selectedWorksheet, setSelectedWorksheet] = useState<Worksheet | null>(null);

  return (
    <div className="min-h-screen pb-12">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2">
              <Brain className="w-8 h-8 text-primary-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">
                ThinkLearn
              </span>
            </Link>
            <div className="flex gap-4 items-center">
              <button className="text-gray-700 hover:text-primary-600 transition">Profile</button>
              <button className="btn-primary text-sm">Upgrade Plan</button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome back, Student!</h1>
          <p className="text-gray-600">Continue your learning journey</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          {[
            { id: 'overview', label: 'Overview', icon: Brain },
            { id: 'worksheets', label: 'Worksheets', icon: BookOpen },
            { id: 'progress', label: 'Progress', icon: Trophy }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 font-semibold border-b-2 transition-all ${
                activeTab === tab.id
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { label: 'Worksheets Completed', value: '23', icon: CheckCircle, color: 'green' },
                { label: 'Current Streak', value: '7 days', icon: Trophy, color: 'amber' },
                { label: 'Thinking Score', value: '87%', icon: Brain, color: 'purple' },
                { label: 'Time This Week', value: '4.5 hrs', icon: TrendingUp, color: 'blue' }
              ].map((stat, i) => (
                <div key={i} className="card">
                  <div className={`w-12 h-12 bg-gradient-to-br from-${stat.color}-400 to-${stat.color}-600 rounded-lg flex items-center justify-center mb-3`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Continue Learning */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Continue Learning</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {worksheets.slice(0, 2).map((worksheet) => (
                  <div
                    key={worksheet.id}
                    onClick={() => setSelectedWorksheet(worksheet)}
                    className="border-2 border-gray-200 rounded-lg p-4 hover:border-primary-500 cursor-pointer transition-all group"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition">
                          {worksheet.title}
                        </h3>
                        <p className="text-sm text-gray-600">{worksheet.grade}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        worksheet.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                        worksheet.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {worksheet.difficulty}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {worksheet.skillsFocus.map((skill, i) => (
                        <span key={i} className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">{worksheet.estimatedTime}</span>
                      <button className="flex items-center gap-1 text-primary-600 font-semibold hover:gap-2 transition-all">
                        Start <Play className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Achievements */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Achievements</h2>
              <div className="space-y-3">
                {[
                  { title: 'Logic Master', description: 'Completed 10 logic puzzles', date: '2 days ago' },
                  { title: 'Week Warrior', description: '7-day learning streak', date: 'Today' },
                  { title: 'Critical Thinker', description: 'Scored 90%+ on 5 worksheets', date: '5 days ago' }
                ].map((achievement, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 bg-gradient-to-r from-primary-50 to-indigo-50 rounded-lg">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{achievement.title}</h3>
                      <p className="text-sm text-gray-600">{achievement.description}</p>
                    </div>
                    <span className="text-sm text-gray-500">{achievement.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Worksheets Tab */}
        {activeTab === 'worksheets' && (
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">All Worksheets</h2>
              <div className="grid gap-4">
                {worksheets.map((worksheet) => (
                  <div
                    key={worksheet.id}
                    onClick={() => setSelectedWorksheet(worksheet)}
                    className="border-2 border-gray-200 rounded-lg p-4 hover:border-primary-500 cursor-pointer transition-all group"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-gray-900 group-hover:text-primary-600 transition">
                          {worksheet.title}
                        </h3>
                        <p className="text-sm text-gray-600">{worksheet.grade} • {worksheet.estimatedTime}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        worksheet.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                        worksheet.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {worksheet.difficulty}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {worksheet.skillsFocus.map((skill, i) => (
                        <span key={i} className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Progress Tab */}
        {activeTab === 'progress' && (
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Thinking Skills Progress</h2>
              <div className="space-y-4">
                {[
                  { skill: 'Logical Reasoning', progress: 85, color: 'purple' },
                  { skill: 'Critical Analysis', progress: 78, color: 'blue' },
                  { skill: 'Creative Problem Solving', progress: 92, color: 'pink' },
                  { skill: 'Evidence Evaluation', progress: 71, color: 'green' },
                  { skill: 'Argumentation', progress: 88, color: 'amber' }
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-900">{item.skill}</span>
                      <span className="text-gray-600">{item.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`bg-gradient-to-r from-${item.color}-400 to-${item.color}-600 h-3 rounded-full transition-all duration-500`}
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Weekly Activity</h3>
                <div className="space-y-3">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-600 w-12">{day}</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-8">
                        <div
                          className="bg-gradient-to-r from-primary-500 to-indigo-500 h-8 rounded-full flex items-center justify-end pr-3"
                          style={{ width: `${Math.random() * 100}%` }}
                        >
                          <span className="text-xs text-white font-semibold">
                            {Math.floor(Math.random() * 60)} min
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Completion Rate</h3>
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-full mb-3">
                    <span className="text-4xl font-bold text-white">87%</span>
                  </div>
                  <p className="text-gray-600">Overall completion rate</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Worksheets started:</span>
                    <span className="font-semibold text-gray-900">26</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Worksheets completed:</span>
                    <span className="font-semibold text-gray-900">23</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Average score:</span>
                    <span className="font-semibold text-gray-900">84%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Worksheet Modal */}
      {selectedWorksheet && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <button
                onClick={() => setSelectedWorksheet(null)}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </button>

              <WorksheetContent worksheet={selectedWorksheet} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WorksheetContent({ worksheet }: { worksheet: Worksheet }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const questions = [
    {
      id: 'q1',
      text: 'If all Bloops are Razzies and all Razzies are Lazzies, what must be true?',
      options: [
        'All Bloops are Lazzies',
        'All Lazzies are Bloops',
        'Some Lazzies might not be Bloops',
        'No Bloops are Lazzies'
      ],
      correct: 0,
      explanation: 'This is a transitive property in logic. If A→B and B→C, then A→C. Since all Bloops are Razzies, and all Razzies are Lazzies, all Bloops must be Lazzies.'
    },
    {
      id: 'q2',
      text: 'Which statement demonstrates the best critical thinking?',
      options: [
        'I believe this because my teacher said so',
        'This must be true because everyone agrees',
        'Based on the evidence presented, this conclusion seems most likely, though alternative explanations should be considered',
        'This is obviously correct'
      ],
      correct: 2,
      explanation: 'Critical thinking involves evidence-based reasoning while acknowledging limitations and alternative viewpoints, rather than relying on authority or consensus alone.'
    },
    {
      id: 'q3',
      text: 'A scientist observes that plants near a factory are dying. What\'s the FIRST step in critical analysis?',
      options: [
        'Conclude the factory is polluting',
        'Gather more data about multiple possible causes',
        'Tell everyone to shut down the factory',
        'Assume it\'s natural plant death'
      ],
      correct: 1,
      explanation: 'Critical thinking requires gathering comprehensive evidence before drawing conclusions. Correlation doesn\'t prove causation - other factors like disease, soil quality, or weather should be investigated.'
    }
  ];

  const handleSubmit = () => {
    setSubmitted(true);
    setShowFeedback(true);
  };

  const score = submitted
    ? (questions.filter((q) => answers[q.id] === q.correct.toString()).length / questions.length) * 100
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{worksheet.title}</h2>
            <div className="flex gap-3 text-sm text-gray-600">
              <span>{worksheet.grade}</span>
              <span>•</span>
              <span>{worksheet.estimatedTime}</span>
              <span>•</span>
              <span className={`font-semibold ${
                worksheet.difficulty === 'Easy' ? 'text-green-600' :
                worksheet.difficulty === 'Medium' ? 'text-amber-600' :
                'text-red-600'
              }`}>
                {worksheet.difficulty}
              </span>
            </div>
          </div>
          {submitted && (
            <div className="text-center">
              <div className={`text-3xl font-bold ${score >= 70 ? 'text-green-600' : 'text-amber-600'}`}>
                {Math.round(score)}%
              </div>
              <div className="text-sm text-gray-600">Your Score</div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {worksheet.skillsFocus.map((skill, i) => (
            <span key={i} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
              {skill}
            </span>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary-50 to-indigo-50 rounded-lg p-4 mb-6 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-gray-900 mb-1">Think Deeply</p>
            <p className="text-sm text-gray-700">
              These questions test your reasoning skills, not just recall. Take your time to analyze each option carefully.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {questions.map((question, qIndex) => (
          <div key={question.id} className="border-2 border-gray-200 rounded-lg p-5">
            <h3 className="font-semibold text-gray-900 mb-4">
              Question {qIndex + 1}: {question.text}
            </h3>
            <div className="space-y-3">
              {question.options.map((option, oIndex) => {
                const isSelected = answers[question.id] === oIndex.toString();
                const isCorrect = oIndex === question.correct;
                const showCorrect = submitted && isCorrect;
                const showIncorrect = submitted && isSelected && !isCorrect;

                return (
                  <label
                    key={oIndex}
                    className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      showCorrect ? 'border-green-500 bg-green-50' :
                      showIncorrect ? 'border-red-500 bg-red-50' :
                      isSelected ? 'border-primary-500 bg-primary-50' :
                      'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={oIndex}
                      checked={isSelected}
                      onChange={(e) => setAnswers({ ...answers, [question.id]: e.target.value })}
                      disabled={submitted}
                      className="mt-1"
                    />
                    <span className="flex-1 text-gray-700">{option}</span>
                    {showCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                    {showIncorrect && <XCircle className="w-5 h-5 text-red-600" />}
                  </label>
                );
              })}
            </div>
            {submitted && showFeedback && (
              <div className="mt-4 p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                <p className="font-semibold text-blue-900 mb-1">Explanation:</p>
                <p className="text-blue-800 text-sm">{question.explanation}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {!submitted ? (
        <button
          onClick={handleSubmit}
          disabled={Object.keys(answers).length !== questions.length}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit Answers
        </button>
      ) : (
        <div className="space-y-3">
          <div className={`card ${score >= 70 ? 'bg-green-50 border-2 border-green-200' : 'bg-amber-50 border-2 border-amber-200'}`}>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {score >= 70 ? 'Great Job!' : 'Keep Practicing!'}
              </h3>
              <p className="text-gray-700">
                {score >= 70
                  ? 'You demonstrated strong critical thinking skills. Keep up the excellent work!'
                  : 'Review the explanations above to strengthen your understanding. Every attempt helps you grow!'}
              </p>
            </div>
          </div>
          <button className="w-full btn-primary">
            Next Worksheet
          </button>
        </div>
      )}
    </div>
  );
}
