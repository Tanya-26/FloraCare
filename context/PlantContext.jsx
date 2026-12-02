import React, { createContext, useReducer } from 'react';

// 1. Initial State
const initialState = {
  plants: [],
  diagnostics: [],
  loading: false,
  error: null
};

// 2. Reducer Function
function plantReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: true };
    case 'SET_PLANTS':
      return { ...state, plants: action.payload, loading: false };
    case 'ADD_PLANT':
      return { ...state, plants: [...state.plants, action.payload] };
    case 'ADD_DIAGNOSTIC':
      return { ...state, diagnostics: [...state.diagnostics, action.payload] };
    default:
      return state;
  }
}

// 3. Create Context
export const PlantContext = createContext();

// 4. Provider Component
export function PlantProvider({ children }) {
  const [state, dispatch] = useReducer(plantReducer, initialState);

  return (
    <PlantContext.Provider value={{ state, dispatch }}>
      {children}
    </PlantContext.Provider>
  );
}