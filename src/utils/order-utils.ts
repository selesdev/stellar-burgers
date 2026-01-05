import { TIngredient, TOrder } from './types';

export const calculateOrderCost = (order: TOrder, ingredients: TIngredient[]): number => {
  return order.ingredients.reduce((acc, id) => {
    const ingredient = ingredients.find((ing) => ing._id === id);
    return acc + (ingredient?.price || 0);
  }, 0);
};

export const getOrderStatus = (status: string) => {
  switch (status) {
    case 'done': return 'Выполнен';
    case 'pending': return 'Готовится';
    case 'created': return 'Создан';
    default: return 'Отменён';
  }
};