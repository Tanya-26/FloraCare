import { useReducer } from 'react';
import monsteraImage from "../assets/monstera deliciosa.png";
import { PlantContext } from './PlantContext.js';
// 1. Initial State with Real Plant Data
const initialState = {
  plants: [
    { 
      id: 1, 
      name: 'Monstera Deliciosa', 
      status: 'Healthy', 
      imageUrl: monsteraImage
    },
    { 
      id: 2, 
      name: 'Fiddle Leaf Fig', 
      status: 'Needs Water', 
      imageUrl: 'https://images.unsplash.com/photo-1597055905691-9ebfc96e5229?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' 
    },
    { 
      id: 3, 
      name: 'Snake Plant', 
      status: 'Healthy', 
      imageUrl: 'https://images.unsplash.com/photo-1593482892290-f54927ae2b7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' 
    }
  ],
  diagnostics: [],
  loading: false,
  error: null
};

// ... (keep your existing plantReducer, PlantContext, and PlantProvider code exactly the same)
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

export default function PlantProvider({ children }) {
  const [state, dispatch] = useReducer(plantReducer, initialState);

  return (
    <PlantContext.Provider value={{ state, dispatch }}>
      {children}
    </PlantContext.Provider>
  );
}