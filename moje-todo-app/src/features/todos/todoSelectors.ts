import type { RootState } from '../../store';
import type { TodoPolozka } from './todoSlice';

export type FiltrUkolu = 'vse' | 'aktivni' | 'hotove';

export function selectVsechnyPolozky(state: RootState): TodoPolozka[] {
  return state.todos.polozky;
}

export function selectStatistiky(state: RootState) {
  const polozky = state.todos.polozky;
  const celkem = polozky.length;
  const hotovo = polozky.filter((p) => p.hotovo).length;
  return {
    celkem,
    hotovo,
    aktivni: celkem - hotovo,
    procent: celkem ? Math.round((hotovo / celkem) * 100) : 0,
  };
}

export function filtrujPolozky(
  polozky: TodoPolozka[],
  filtr: FiltrUkolu,
): TodoPolozka[] {
  switch (filtr) {
    case 'aktivni':
      return polozky.filter((p) => !p.hotovo);
    case 'hotove':
      return polozky.filter((p) => p.hotovo);
    default:
      return polozky;
  }
}
