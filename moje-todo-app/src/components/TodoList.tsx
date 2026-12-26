import { useSelector, useDispatch } from 'react-redux';
import { prepni, odeber } from '../features/todos/todoSlice';
import {
  filtrujPolozky,
  selectVsechnyPolozky,
  type FiltrUkolu,
} from '../features/todos/todoSelectors';
import type { AppDispatch } from '../store';
import type { Priorita } from '../features/todos/todoSlice';
import styles from './TodoList.module.css';

interface TodoListProps {
  filtr: FiltrUkolu;
}

const PRIORITA_LABEL: Record<Priorita, string> = {
  nizka: 'nízká',
  stredni: 'střední',
  vysoka: 'vysoká',
};

export default function TodoList({ filtr }: TodoListProps) {
  const vsechny = useSelector(selectVsechnyPolozky);
  const polozky = filtrujPolozky(vsechny, filtr);
  const dispatch = useDispatch<AppDispatch>();

  if (!vsechny.length) {
    return <p className={styles.empty}>Zatím žádné úkoly — napiš první výše.</p>;
  }

  if (!polozky.length) {
    return (
      <p className={styles.empty}>
        V tomto filtru nic není — zkus „Vše“ nebo přidej úkol.
      </p>
    );
  }

  return (
    <ul className={styles.list}>
      {polozky.map((t) => (
        <li
          key={t.id}
          className={`${styles.item} ${t.hotovo ? styles.done : ''} ${styles[t.priorita]}`}
        >
          <button
            type="button"
            className={styles.check}
            onClick={() => dispatch(prepni(t.id))}
            aria-label={t.hotovo ? 'Označit jako aktivní' : 'Označit jako hotové'}
          >
            {t.hotovo ? '✅' : '⬜'}
          </button>
          <div className={styles.body}>
            <span className={styles.text}>{t.text}</span>
            <span className={styles.meta}>
              priorita: {PRIORITA_LABEL[t.priorita]}
            </span>
          </div>
          <button
            type="button"
            className={styles.delete}
            onClick={() => dispatch(odeber(t.id))}
            aria-label="Smazat úkol"
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  );
}
