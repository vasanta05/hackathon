import React, { useEffect, useState } from 'react';
import API from '../utils/api';
import { Headphones, Mic, BookOpen, PenTool, CheckCircle, RefreshCcw, AlertTriangle } from 'lucide-react';
import ListeningSkill from '../components/lsrw/ListeningSkill';
import SpeakingSkill from '../components/lsrw/SpeakingSkill';
import ReadingSkill from '../components/lsrw/ReadingSkill';
import WritingSkill from '../components/lsrw/WritingSkill';

const FALLBACK_DATA = {
  listening: [
    { id: 'l1', prompt: 'Listen and identify the deadline.', text: 'The final submission for the scholarship application is June 15th at midnight.', options: ['June 5th', 'June 15th', 'July 15th', 'June 50th'], answer: 1 },
    { id: 'l2', prompt: 'What focus area was mentioned?', text: 'Our priority this year is expanding into Asian markets while maintaining product quality.', options: ['Product quality', 'Asian markets', 'Reducing prices', 'Hiring staff'], answer: 1 },
    { id: 'l3', prompt: 'Where is the meeting scheduled?', text: 'The team meeting has been moved to Conference Room B on the third floor.', options: ['Room A', 'Third floor', 'Conference Room B', 'Lobby'], answer: 2 },
    { id: 'l4', prompt: 'What is the required software?', text: 'All developers must install Docker and Kubernetes before the sprint starts.', options: ['Java', 'Docker and Kubernetes', 'Python', 'VS Code'], answer: 1 },
    { id: 'l5', prompt: 'When should you arrive?', text: 'Please make sure to arrive at least 15 minutes early for the interview to complete paperwork.', options: ['On time', '10 mins early', '15 mins early', '5 mins late'], answer: 2 },
    { id: 'l6', prompt: 'What is the subject of the email?', text: 'I am writing to confirm our appointment for the technical round next Tuesday.', options: ['Rescheduling', 'Appointment confirmation', 'Feedback', 'Offer letter'], answer: 1 },
    { id: 'l7', prompt: 'What was the reported issue?', text: 'The client reported a critical bug in the login module after the latest update.', options: ['Database error', 'Login module bug', 'UI glitch', 'Slow performance'], answer: 1 },
    { id: 'l8', prompt: 'What is the recommended tool?', text: 'For version control, we strictly follow the Git workflow used in open-source projects.', options: ['SVN', 'Mercurial', 'Git', 'PlasticSCM'], answer: 2 },
    { id: 'l9', prompt: 'How should you contact support?', text: 'If you face any issues, please raise a ticket on our internal portal.', options: ['Email', 'Call', 'Internal portal ticket', 'Slack'], answer: 2 },
    { id: 'l10', prompt: 'What is the dress code?', text: 'The office dress code is business casual, except for client meetings where formal attire is required.', options: ['Casual', 'Formal', 'Business casual', 'Uniform'], answer: 2 }
  ],
  speaking: [
    { id: 's1', prompt: 'Introduce yourself in 3 sentences focus on your skills.', hints: ['Greet', 'Mention degree', 'Highlight 2 skills'] },
    { id: 's2', prompt: 'How would you handle a conflict with a colleague?', hints: ['Stay calm', 'Direct communication', 'Seek solution'] }
  ],
  reading: [
    { id: 'r1', prompt: 'What is the main benefit of AI in healthcare?', passage: 'Artificial Intelligence is revolutionizing healthcare by providing faster diagnoses and personalized treatment plans. It helps doctors analyze vast amounts of data in seconds.', options: ['Cheaper medicine', 'Faster diagnoses', 'More doctors', 'Better hospitals'], answer: 1 },
    { id: 'r2', prompt: 'What should you do before an interview?', passage: 'Preparation is key to a successful interview. Research the company, practice common questions, and dress professionally to make a good first impression.', options: ['Arrive late', 'Research the company', 'Buy new shoes', 'Ignore company history'], answer: 1 },
    { id: 'r3', prompt: 'What is the core principle of Agile?', passage: 'Agile methodology emphasizes iterative development, team collaboration, and customer feedback. It allows teams to respond to changing requirements quickly.', options: ['Long-term planning', 'Iterative development', 'Individual work', 'Fixed requirements'], answer: 1 },
    { id: 'r4', prompt: 'Why is Cybersecurity important for businesses?', passage: 'As businesses digitize, cybersecurity becomes critical to protect sensitive data from breaches. Implementing robust firewalls and encryption is no longer optional.', options: ['To increase speed', 'To protect sensitive data', 'To save electricity', 'To hire more staff'], answer: 1 },
    { id: 'r5', prompt: 'What does Cloud Computing offer?', passage: 'Cloud computing provides on-demand access to computing resources like servers and storage over the internet, reducing the need for on-premise infrastructure.', options: ['Faster internet', 'On-demand resources', 'Better monitors', 'Free software'], answer: 1 },
    { id: 'r6', prompt: 'What is the primary role of a Product Manager?', passage: 'A Product Manager bridges the gap between business, design, and engineering teams to ensure the product meets customer needs and business goals.', options: ['Writing code', 'Designing icons', 'Bridging team gaps', 'Sales calls'], answer: 2 },
    { id: 'r7', prompt: 'What is "Clean Code"?', passage: 'Clean code is code that is easy to read, understand, and maintain. It follows consistent naming conventions and modular design principles.', options: ['Code with no gaps', 'Easy to read/maintain', 'Very short code', 'Code in one file'], answer: 1 },
    { id: 'r8', prompt: 'How does Machine Learning improve over time?', passage: 'Machine Learning algorithms improve their performance as they are exposed to more data, allowing them to make more accurate predictions or decisions.', options: ['By manual updates', 'Exposure to more data', 'Using more power', 'Faster processors'], answer: 1 },
    { id: 'r9', prompt: 'What is the benefit of Version Control?', passage: 'Version control systems like Git allow multiple developers to work on the same codebase simultaneously without overwriting each other\'s changes.', options: ['Code encryption', 'Simultaneous collaboration', 'Faster compilation', 'Auto-typing'], answer: 1 },
    { id: 'r10', prompt: 'Why is emotional intelligence valued in leadership?', passage: 'Leaders with high emotional intelligence can better manage team dynamics, resolve conflicts, and motivate employees through empathy and self-awareness.', options: ['Technical skills', 'Managing team dynamics', 'Strict discipline', 'Financial knowledge'], answer: 1 }
  ],
  writing: [
    { id: 'w1', type: 'email', prompt: 'Write a professional email to your manager requesting 2 days of leave for a personal emergency.', hints: ['Use formal salutation', 'State reason briefly', 'Mention dates clearly', 'Express willingness to complete pending work'] },
    { id: 'w2', type: 'pitch', prompt: 'Write a short 2-sentence pitch for a web application project you built.', hints: ['Problem solved', 'Tech stack used'] }
  ]
};

export default function CommunicationTest() {
  const [data, setData] = useState(FALLBACK_DATA);
  const [activeTab, setActiveTab] = useState('listening');
  const [answers, setAnswers] = useState({});
  const [writingInputs, setWritingInputs] = useState({});
  const [speechTranscripts, setSpeechTranscripts] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [scores, setScores] = useState({ listening: 0, speaking: 0, reading: 0, writing: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/tests/communication')
      .then(r => {
        if (r.data && Object.keys(r.data).some(k => r.data[k]?.length > 0)) {
          setData(prev => ({
            listening: r.data.listening?.length ? r.data.listening : prev.listening,
            speaking: r.data.speaking?.length ? r.data.speaking : prev.speaking,
            reading: r.data.reading?.length ? r.data.reading : prev.reading,
            writing: r.data.writing?.length ? r.data.writing : prev.writing
          }));
        }
      })
      .catch(e => console.error('Error fetching communication data:', e))
      .finally(() => setLoading(false));
  }, []);

  const calculateScores = () => {
    const newScores = { listening: 0, speaking: 0, reading: 0, writing: 0 };
    
    // Listening
    let lCorrect = 0;
    (data.listening || []).forEach(q => { if (answers[q.id] === q.answer) lCorrect++; });
    newScores.listening = data.listening.length ? (lCorrect / data.listening.length) * 10 : 0;

    // Reading
    let rCorrect = 0;
    (data.reading || []).forEach(q => { if (answers[q.id] === q.answer) rCorrect++; });
    newScores.reading = data.reading.length ? (rCorrect / data.reading.length) * 10 : 0;

    // Writing
    let wScore = 0;
    (data.writing || []).forEach(q => {
      const input = writingInputs[q.id] || '';
      let qPoints = 0;
      if (input.length > 50) qPoints += 5;
      if (q.hints && q.hints.some(h => input.toLowerCase().includes(h.toLowerCase()))) qPoints += 5;
      wScore += qPoints;
    });
    newScores.writing = data.writing.length ? (wScore / (data.writing.length * 10)) * 10 : 0;

    // Speaking (Based on transcripts)
    let sScore = 0;
    (data.speaking || []).forEach(q => {
      const transcript = speechTranscripts[q.id] || '';
      let qPoints = 0;
      if (transcript.length > 30) qPoints += 5;
      if (q.hints && q.hints.some(h => transcript.toLowerCase().includes(h.toLowerCase()))) qPoints += 5;
      sScore += qPoints;
    });
    newScores.speaking = data.speaking.length ? (sScore / (data.speaking.length * 10)) * 10 : 0;
    if (newScores.speaking === 0 && Object.keys(speechTranscripts).length === 0) newScores.speaking = 5; // Base score if attempted but failed

    return newScores;
  };

  const handleSubmit = async () => {
    const finalScores = calculateScores();
    setScores(finalScores);
    setSubmitted(true);
    const avg = Object.values(finalScores).reduce((a, b) => a + b, 0) / 4;
    try {
      await API.post('/tests/submit', {
        test_type: 'communication',
        score: avg,
        total: 10,
        details: { lsrw_scores: finalScores }
      });
    } catch (e) { console.error('Error submitting test:', e); }
  };

  const tabs = [
    { id: 'listening', label: 'Listening', icon: <Headphones size={20} /> },
    { id: 'speaking', label: 'Speaking', icon: <Mic size={20} /> },
    { id: 'reading', label: 'Reading', icon: <BookOpen size={20} /> },
    { id: 'writing', label: 'Writing', icon: <PenTool size={20} /> },
  ];

  const currentQuestions = data[activeTab] || [];

  return (
    <div className="content-area fade-in">
      <div style={{ marginBottom: 24 }}>
        <h1 className="section-title">🗣️ LSRW Communication Module</h1>
        <p className="section-sub">Practice Listening, Speaking, Reading, and Writing to master your communication skills</p>
      </div>

      {!submitted ? (
        <>
          <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 24 }}>
            <div style={{ display: 'flex', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    flex: 1,
                    padding: '16px 20px',
                    border: 'none',
                    background: activeTab === tab.id ? 'var(--card-bg)' : 'transparent',
                    color: activeTab === tab.id ? 'var(--accent)' : 'var(--text2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    borderBottom: activeTab === tab.id ? '2px solid var(--accent)' : '2px solid transparent'
                  }}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            <div style={{ padding: 24 }}>
              {currentQuestions.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 40, color: 'var(--text3)' }}>
                  <AlertTriangle size={48} style={{ marginBottom: 16, opacity: 0.5 }} />
                  <p>No questions currently loaded for this section.</p>
                </div>
              ) : (
                <>
                  {activeTab === 'listening' && (
                    <ListeningSkill
                      questions={data.listening}
                      answers={answers}
                      onAnswer={(qid, oid) => setAnswers({ ...answers, [qid]: oid })}
                      submitted={submitted}
                    />
                  )}

                  {activeTab === 'speaking' && (
                    <SpeakingSkill 
                      questions={data.speaking} 
                      transcripts={speechTranscripts}
                      onTranscriptChange={(qid, text) => setSpeechTranscripts({...speechTranscripts, [qid]: text})}
                      submitted={submitted}
                    />
                  )}

                  {activeTab === 'reading' && (
                    <ReadingSkill
                      questions={data.reading}
                      answers={answers}
                      onAnswer={(qid, oid) => setAnswers({ ...answers, [qid]: oid })}
                      submitted={submitted}
                    />
                  )}

                  {activeTab === 'writing' && (
                    <WritingSkill
                      questions={data.writing}
                      inputs={writingInputs}
                      onInputChange={(qid, val) => setWritingInputs({ ...writingInputs, [qid]: val })}
                      submitted={submitted}
                    />
                  )}
                </>
              )}
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <button className="btn btn-primary btn-lg" onClick={handleSubmit} style={{ gap: 8 }}>
              <CheckCircle size={20} /> Complete LSRW Assessment
            </button>
          </div>
        </>
      ) : (
        <div className="card fade-in" style={{ textAlign: 'center', background: 'var(--bg2)', padding: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>🏆</div>
          <h2 style={{ marginBottom: 12 }}>Assessment Completed!</h2>
          <p style={{ color: 'var(--text2)', marginBottom: 32 }}>Review your performance and correct answers below.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16, marginBottom: 32 }}>
            {Object.entries(scores).map(([key, val]) => (
              <div key={key} style={{ background: 'var(--card-bg)', padding: 20, borderRadius: 16, border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ textTransform: 'capitalize', color: 'var(--text3)', fontSize: 12, fontWeight: 600, letterSpacing: '0.05em', marginBottom: 10 }}>{key}</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--accent)' }}>{val.toFixed(1)}<span style={{ fontSize: 14, color: 'var(--text3)', fontWeight: 400 }}> / 10</span></div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'left', marginBottom: 32 }}>
            <h4 style={{ marginBottom: 16, borderBottom: '1px solid var(--border)', paddingBottom: 8 }}>Detailed Review</h4>
            <div style={{ maxHeight: '400px', overflowY: 'auto', paddingRight: 10 }}>
              <ListeningSkill questions={data.listening} answers={answers} submitted={true} />
              <div className="divider" />
              <ReadingSkill questions={data.reading} answers={answers} submitted={true} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={() => { setSubmitted(false); setAnswers({}); setWritingInputs({}); setSpeechTranscripts({}); }}>
              <RefreshCcw size={18} style={{ marginRight: 8 }} /> Retake Assessment
            </button>
            <button className="btn btn-primary" onClick={() => window.location.href='/dashboard'}>
              Go to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
