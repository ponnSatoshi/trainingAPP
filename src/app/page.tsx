'use client';

import { useState, useEffect } from 'react';
import styles from './components/TrainingForm.module.css';

interface TrainingLog {
  id: number;
  exercise: string;
  weight: number;
  reps: number;
  createdAt: string;
}

const EXERCISES = [
  'Bench Press',
  'Squat',
  'Deadlift',
  'Overhead Press',
  'Barbell Row',
  'Pull Up',
  'Dumbbell Curl',
  'Tricep Extension',
];

export default function Home() {
  const [exercise, setExercise] = useState(EXERCISES[0]);
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [history, setHistory] = useState<TrainingLog[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await fetch('/api/logs');
      if (res.ok) {
        const data = await res.json();
        setHistory(data);
      }
    } catch (error) {
      console.error('Failed to fetch history', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/logs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          exercise,
          weight,
          reps,
        }),
      });

      if (res.ok) {
        setWeight('');
        setReps('');
        fetchHistory();
      }
    } catch (error) {
      console.error('Failed to save log', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <h1>Training Tracker</h1>

      <div className={styles.container}>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Exercise</label>
            <select
              className={styles.select}
              value={exercise}
              onChange={(e) => setExercise(e.target.value)}
            >
              {EXERCISES.map((ex) => (
                <option key={ex} value={ex}>
                  {ex}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Weight (kg)</label>
            <input
              type="number"
              className={styles.input}
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g. 100"
              required
              step="0.5"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Reps</label>
            <input
              type="number"
              className={styles.input}
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              placeholder="e.g. 10"
              required
            />
          </div>

          <button type="submit" className={styles.button} disabled={loading}>
            {loading ? 'Saving...' : 'Save Log'}
          </button>
        </form>
      </div>

      <div className={styles.historyList}>
        <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 600 }}>Recent History</h2>
        {history.map((log) => (
          <div key={log.id} className={styles.historyItem}>
            <div className={styles.historyDetails}>
              <span className={styles.exerciseName}>{log.exercise}</span>
              <span className={styles.stats}>
                {log.weight}kg × {log.reps} reps
              </span>
            </div>
            <span className={styles.date}>
              {new Date(log.createdAt).toLocaleDateString()}
            </span>
          </div>
        ))}
        {history.length === 0 && (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No logs yet.</p>
        )}
      </div>
    </main>
  );
}
