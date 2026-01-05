import { useEffect, FC } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import { getIngredients } from '../../services/slices/ingredientsSlice';
import { Preloader } from '@ui';
import { BurgerIngredients } from '../../components/burger-ingredients';
import { BurgerConstructor } from '../../components/burger-constructor';

export const ConstructorPage: FC = () => {
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.ingredients);

  useEffect(() => {
    dispatch(getIngredients());
  }, [dispatch]);

  if (isLoading) return <Preloader />;

  return (
    <main style={{ display: 'flex', gap: '40px', justifyContent: 'center' }}>
      <BurgerIngredients />
      <BurgerConstructor />
    </main>
  );
};