import { FC, useState, useEffect, SyntheticEvent } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import { updateUser } from '../../services/slices/userSlice';
import { Input, Button } from '@ya.praktikum/react-developer-burger-ui-components';

export const Profile: FC = () => {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [formValue, setFormValue] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: ''
  });

  const isFormChanged = 
    formValue.name !== user?.name || 
    formValue.email !== user?.email || 
    formValue.password !== '';

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValue({ ...formValue, [e.target.name]: e.target.value });
  };

  const onCancel = (e: SyntheticEvent) => {
    e.preventDefault();
    setFormValue({
      name: user?.name || '',
      email: user?.email || '',
      password: ''
    });
  };

  const onSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    dispatch(updateUser(formValue));
  };

  return (
    <form  onSubmit={onSubmit}>
      <Input
        type={'text'}
        placeholder={'Имя'}
        onChange={onChange}
        value={formValue.name}
        name={'name'}
        icon={'EditIcon'}
      />
      <Input
        type={'email'}
        placeholder={'E-mail'}
        onChange={onChange}
        value={formValue.email}
        name={'email'}
        icon={'EditIcon'}
      />
      <Input
        type={'password'}
        placeholder={'Пароль'}
        onChange={onChange}
        value={formValue.password}
        name={'password'}
        icon={'EditIcon'}
      />
      
      {isFormChanged && (
        <div>
          <Button htmlType='button' type='secondary' onClick={onCancel}>
            Отмена
          </Button>
          <Button htmlType='submit' type='primary'>
            Сохранить
          </Button>
        </div>
      )}
    </form>
  );
};