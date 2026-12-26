import { useState, type FormEvent } from 'react';
import { useDispatch } from 'react-redux';
import { pridej, type Priorita } from '../features/todos/todoSlice';
import type { AppDispatch } from '../store';
import styles from './TodoForm.module.css';

export default function TodoForm() {
  const [text, setText] = useState('');
  const [priorita, setPriorita] = useState<Priorita>('stredni');
  const dispatch = useDispatch<AppDispatch>();

  const odeslat = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch(pridej({ text: trimmed, priorita }));
    setText('');
  };

  return (
    <form className={styles.form} onSubmit={odeslat}>
      <input
        className={styles.input}
        type="text"
        placeholder="Nový úkol…"
        value={text}
        onChange={(e) => setText(e.target.value)}
        autoComplete="off"
      />
      <select
        className={styles.select}
        value={priorita}
        onChange={(e) => setPriorita(e.target.value as Priorita)}
        aria-label="Priorita"
      >
        <option value="nizka">Nízká</option>
        <option value="stredni">Střední</option>
        <option value="vysoka">Vysoká</option>
      </select>
      <button type="submit" className={styles.btn}>
        Přidat
      </button>
    </form>
  );
}
