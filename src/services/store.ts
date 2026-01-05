import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { 
  useDispatch as dispatchHook, 
  useSelector as selectorHook, 
  TypedUseSelectorHook 
} from 'react-redux';

import ingredientsReducer from './slices/ingredientsSlice';
import userReducer from './slices/userSlice';
import constructorReducer from './slices/constructorSlice';
import newOrderReducer from './slices/newOrderSlice';
import ordersReducer from './slices/ordersSlice';

const rootReducer = combineReducers({
  ingredients: ingredientsReducer,
  user: userReducer,
  burgerConstructor: constructorReducer,
  newOrder: newOrderReducer,
  orders: ordersReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

export const useDispatch: () => AppDispatch = dispatchHook;
export const useSelector: TypedUseSelectorHook<RootState> = selectorHook;