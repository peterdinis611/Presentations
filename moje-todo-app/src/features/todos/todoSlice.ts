import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type Priorita = 'nizka' | 'stredni' | 'vysoka';

export interface TodoPolozka {
  id: number;
  text: string;
  hotovo: boolean;
  priorita: Priorita;
  vytvoreno: number;
}

export interface PridejPayload {
  text: string;
  priorita: Priorita;
}

export interface TodosState {
  polozky: TodoPolozka[];
}

const initialState: TodosState = {
  polozky: [
    {
      id: 1,
      text: 'Naučit React hooks',
      hotovo: true,
      priorita: 'vysoka',
      vytvoreno: Date.now() - 86400000,
    },
    {
      id: 2,
      text: 'Nastylovat TodoForm.module.css',
      hotovo: false,
      priorita: 'stredni',
      vytvoreno: Date.now() - 3600000,
    },
  ],
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    pridej: (state, action: PayloadAction<PridejPayload>) => {
      state.polozky.unshift({
        id: Date.now(),
        text: action.payload.text,
        priorita: action.payload.priorita,
        hotovo: false,
        vytvoreno: Date.now(),
      });
    },
    prepni: (state, action: PayloadAction<number>) => {
      const t = state.polozky.find((x) => x.id === action.payload);
      if (t) t.hotovo = !t.hotovo;
    },
    odeber: (state, action: PayloadAction<number>) => {
      state.polozky = state.polozky.filter((x) => x.id !== action.payload);
    },
    vycistiHotove: (state) => {
      state.polozky = state.polozky.filter((x) => !x.hotovo);
    },
  },
});

export const { pridej, prepni, odeber, vycistiHotove } = todoSlice.actions;
export default todoSlice.reducer;
