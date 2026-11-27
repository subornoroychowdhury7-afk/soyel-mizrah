import React, { useState } from 'react';
import { Award, Lock, RotateCcw, Sparkles, Unlock } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/storyData';
import { api } from '../utils/api';

export default function TeaseQuiz({ progress, setProgress }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);

  const q = QUIZ_QUESTIONS[currentIdx];
  const answered = selectedIdx !== null;
  const isCorrect = answered && selectedIdx === q.correctIndex;

  const handleSelect = (idx) => {
    if (answered) return;
    setSelectedIdx(idx);
    if (idx === q.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = async () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
      return;
    }

    setFinished(true);
    setSaving(true);
    const verdict =
      score >= 7
        ? 'Queen of Soyel’s Heart (Official Principal Approved!)'
        : score >= 5
        ? 'Cutest Troublemaker Alive'
        : 'Still Getting Teased with Toy Bikes Forever';
    try {
      const res = await api.saveQuizResult({
        playerName: 'Mizrah',
        score,
        totalQuestions: QUIZ_QUESTIONS.length,
        verdict,
      });
      setProgress(res.progress);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div id="quiz" className="glass-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <div>
          <span className="section-kicker" style={{ marginBottom: '0.4rem' }}>
            <Sparkles size={13} />
            Tease Mode Quiz
          </span>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', margin: 0 }}>
            How Well Do You Know Us, Mizrah?
          </h3>
        </div>

        <div style={{ fontSize: '0.84rem', color: 'var(--gold)', textAlign: 'right' }}>
          <div>Best Score: {progress?.quizHighScore ?? 0} / {QUIZ_QUESTIONS.length}</div>
          <div style={{ color: 'var(--blush-muted)' }}>
            {progress?.secretLetterUnlocked ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: '#8ae8b4' }}>
                <Unlock size={13} /> Secret Letter Unlocked
              </span>
            ) : (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <Lock size={13} /> Score 5+ to unlock secret letter
              </span>
            )}
          </div>
        </div>
      </div>

      {!finished ? (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', color: 'var(--blush-muted)', marginBottom: '0.8rem' }}>
            <span>Question {currentIdx + 1} of {QUIZ_QUESTIONS.length}</span>
            <span>Current Score: {score}</span>
          </div>

          <p style={{ fontSize: '1.08rem', fontWeight: 600, marginTop: 0, marginBottom: '1rem' }}>
            {q.question}
          </p>

          <div style={{ display: 'grid', gap: '0.65rem' }}>
            {q.options.map((opt, idx) => {
              let cls = 'quiz-option';
              if (answered) {
                if (idx === q.correctIndex) cls += ' correct';
                else if (idx === selectedIdx) cls += ' wrong';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  className={cls}
                  disabled={answered}
                  onClick={() => handleSelect(idx)}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="pickup-banner">
              <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold)', marginBottom: '0.3rem' }}>
                {isCorrect ? 'Soyel’s Pickup Tease ♥' : 'Caught You! Tease Incoming ♥'}
              </div>
              <p className="script-accent" style={{ fontSize: '1.28rem', margin: '0 0 0.85rem', color: '#ffd0da' }}>
                “{isCorrect ? q.pickupRight : q.pickupWrong}”
              </p>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleNext}>
                {currentIdx + 1 < QUIZ_QUESTIONS.length ? 'Next Question' : 'See My Verdict'}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '1rem 0' }}>
          <Award size={44} color="#f0be8d" style={{ margin: '0 auto 0.6rem' }} />
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', margin: '0 0 0.4rem' }}>
            You Scored {score} / {QUIZ_QUESTIONS.length}!
          </h4>
          <p style={{ color: 'var(--blush-muted)', marginBottom: '1.2rem' }}>
            {saving
              ? 'Saving your score to MongoDB...'
              : 'Every right or wrong answer still ends the same way: Soyel teasing Mizrah endlessly.'}
          </p>

          {progress?.secretLetterUnlocked && (
            <div
              style={{
                textAlign: 'left',
                background: 'rgba(240, 190, 141, 0.08)',
                border: '1px solid var(--border-soft)',
                borderRadius: '18px',
                padding: '1.15rem',
                marginBottom: '1.2rem',
              }}
            >
              <div style={{ fontSize: '0.76rem', color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.4rem' }}>
                Unlocked Secret Note from Sk Soyel Aftab
              </div>
              <p style={{ margin: 0, lineHeight: 1.7 }}>
                Dear Mizrah, thank you for surviving my worst jokes, my toy-bike betrayal, and that
                infamous school stairs day. Since October 28, 2024—and honestly since the very first
                minute you marched to the principal about me—you have been my favorite human on this
                planet. Happy everything, forever.
              </p>
            </div>
          )}

          <button type="button" className="btn btn-primary" onClick={handleReset}>
            <RotateCcw size={16} />
            Play Quiz Again
          </button>
        </div>
      )}
    </div>
  );
}
