import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from './store';
import { selectStatistiky } from './features/todos/todoSelectors';
import type { FiltrUkolu } from './features/todos/todoSelectors';
import { vycistiHotove } from './features/todos/todoSlice';
import TodoHeader from './components/TodoHeader';
import TodoForm from './components/TodoForm';
import TodoFilter from './components/TodoFilter';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [filtr, setFiltr] = useState<FiltrUkolu>('vse');
  const stats = useSelector(selectStatistiky);
  const hotovoCount = useSelector(
    (s: RootState) => s.todos.polozky.filter((p) => p.hotovo).length,
  );
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className="todo-app-wrap">
      <main className="todo-card">
        <TodoHeader
          celkem={stats.celkem}
          hotovo={stats.hotovo}
          aktivni={stats.aktivni}
          procent={stats.procent}
        />
        <TodoForm />
        <TodoFilter
          filtr={filtr}
          onChange={setFiltr}
          celkem={stats.celkem}
          aktivni={stats.aktivni}
          hotovo={stats.hotovo}
        />
        <TodoList filtr={filtr} />
        {hotovoCount > 0 && (
          <button
            type="button"
            className="todo-clear-btn"
            onClick={() => dispatch(vycistiHotove())}
          >
            Smazat dokončené ({hotovoCount})
          </button>
        )}
      </main>
    </div>
  );
}

export default App;
