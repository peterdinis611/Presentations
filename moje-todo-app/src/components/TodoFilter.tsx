import type { FiltrUkolu } from '../features/todos/todoSelectors';
import styles from './TodoFilter.module.css';

interface TodoFilterProps {
  filtr: FiltrUkolu;
  onChange: (filtr: FiltrUkolu) => void;
  aktivni: number;
  hotovo: number;
  celkem: number;
}

const FILTRY: { id: FiltrUkolu; label: string }[] = [
  { id: 'vse', label: 'Vše' },
  { id: 'aktivni', label: 'Aktivní' },
  { id: 'hotove', label: 'Hotové' },
];

export default function TodoFilter({
  filtr,
  onChange,
  aktivni,
  hotovo,
  celkem,
}: TodoFilterProps) {
  const pocty: Record<FiltrUkolu, number> = {
    vse: celkem,
    aktivni,
    hotove: hotovo,
  };

  return (
    <div className={styles.wrap} role="tablist" aria-label="Filtr úkolů">
      {FILTRY.map((f) => (
        <button
          key={f.id}
          type="button"
          role="tab"
          aria-selected={filtr === f.id}
          className={filtr === f.id ? styles.btnActive : styles.btn}
          onClick={() => onChange(f.id)}
        >
          {f.label}
          <span className={styles.badge}>{pocty[f.id]}</span>
        </button>
      ))}
    </div>
  );
}
