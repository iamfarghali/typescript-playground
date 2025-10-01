import React, { useEffect, useReducer, type Reducer } from 'react';

export function useLocalStorageReducer<S, A>(
  key: string,
  reducer: Reducer<S, A>,
  initialState: S
) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    const item = localStorage.getItem(key);
    return item ? (JSON.parse(item) as S) : init;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, dispatch] as [S, React.Dispatch<A>];
}
