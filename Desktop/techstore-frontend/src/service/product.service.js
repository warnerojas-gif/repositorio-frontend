import { authFetch } from './api';

export const getProducts = async () => {
  const res = await authFetch('http://localhost:4000/api/products');
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
};
