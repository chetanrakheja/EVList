import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import apiService from '../services/api';

interface Charger {
  _id: string;
  name: string;
  description: string;
  chargerType: string;
  powerOutput: string;
  pricePerHour: string;
  pricePerKWh: string;
  isAvailable: boolean;
  location: {
    address: string;
    city: string;
    state: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  host: string;
}

interface ChargerState {
  chargers: Charger[];
  loading: boolean;
  error: string | null;
  filters: {
    lat?: number;
    lng?: number;
    radius: number;
    chargerType?: string;
    priceMin?: string;
    priceMax?: string;
    available?: boolean;
  };
}

type ChargerAction =
  | { type: 'FETCH_CHARGERS_START' }
  | { type: 'FETCH_CHARGERS_SUCCESS'; payload: Charger[] }
  | { type: 'FETCH_CHARGERS_FAILURE'; payload: string }
  | { type: 'SET_FILTERS'; payload: Partial<ChargerState['filters']> }
  | { type: 'CLEAR_FILTERS' };

const initialState: ChargerState = {
  chargers: [],
  loading: false,
  error: null,
  filters: {
    radius: 10,
  },
};

const chargerReducer = (state: ChargerState, action: ChargerAction): ChargerState => {
  switch (action.type) {
    case 'FETCH_CHARGERS_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_CHARGERS_SUCCESS':
      return { ...state, chargers: action.payload, loading: false };
    case 'FETCH_CHARGERS_FAILURE':
      return { ...state, error: action.payload, loading: false };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'CLEAR_FILTERS':
      return { ...state, filters: { radius: 10 } };
    default:
      return state;
  }
};

interface ChargerContextType extends ChargerState {
  fetchChargers: () => Promise<void>;
  setFilters: (filters: Partial<ChargerState['filters']>) => void;
  clearFilters: () => void;
  getChargerById: (id: string) => Charger | undefined;
}

const ChargerContext = createContext<ChargerContextType | undefined>(undefined);

export const useCharger = () => {
  const context = useContext(ChargerContext);
  if (!context) {
    throw new Error('useCharger must be used within a ChargerProvider');
  }
  return context;
};

interface ChargerProviderProps {
  children: ReactNode;
}

export const ChargerProvider: React.FC<ChargerProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(chargerReducer, initialState);

  const fetchChargers = async () => {
    dispatch({ type: 'FETCH_CHARGERS_START' });
    
    try {
      const data = await apiService.getChargers(state.filters);
      dispatch({ type: 'FETCH_CHARGERS_SUCCESS', payload: data });
    } catch (error) {
      dispatch({ type: 'FETCH_CHARGERS_FAILURE', payload: error instanceof Error ? error.message : 'Unknown error' });
    }
  };

  const setFilters = (filters: Partial<ChargerState['filters']>) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const clearFilters = () => {
    dispatch({ type: 'CLEAR_FILTERS' });
  };

  const getChargerById = (id: string) => {
    return state.chargers.find(charger => charger._id === id);
  };

  useEffect(() => {
    fetchChargers();
  }, [state.filters]);

  const value: ChargerContextType = {
    ...state,
    fetchChargers,
    setFilters,
    clearFilters,
    getChargerById,
  };

  return <ChargerContext.Provider value={value}>{children}</ChargerContext.Provider>;
};
