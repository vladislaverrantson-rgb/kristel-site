import Link from 'next/link';
import AddProductForm from './AddProductForm';

export const metadata = {
  title: 'Добавить товар · Kristel',
  robots: 'noindex, nofollow',
};

export default function AddProductPage({ searchParams }: { searchParams: { token?: string } }) {
  if (searchParams.token !== '09101996') {
    return (
      <main style={{ fontFamily: 'system-ui', maxWidth: 600, margin: '80px auto', padding: 20 }}>
        <h1>Доступ запрещён</h1>
        <p>Неверный или отсутствует код доступа.</p>
        <p><Link href="/" style={{ color: '#C94945' }}>На главную</Link></p>
      </main>
    );
  }

  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 600, margin: '40px auto', padding: 20 }}>
      <h1>Добавить товар в каталог Kristel</h1>
      <p>Загрузите фото, укажите название, категорию, цену и бренд — товар появится на сайте.</p>
      <AddProductForm />
    </main>
  );
}
