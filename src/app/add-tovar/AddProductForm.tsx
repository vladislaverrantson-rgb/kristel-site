'use client';

import { useState } from 'react';

export default function AddProductForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);
    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/add-product', {
        method: 'POST',
        body: formData,
      });
      const json = await res.json();
      if (res.ok) {
        setStatus('success');
        setMessage('Товар добавлен в каталог!');
        form.reset();
      } else {
        setStatus('error');
        setMessage(json.error || 'Ошибка при добавлении');
      }
    } catch (err) {
      setStatus('error');
      setMessage(String(err));
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>
        Фото товара
        <input type="file" accept="image/*" name="file" required />
      </label>
      <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>
        Название
        <input type="text" name="title" required style={{ width: '100%', padding: 8 }} />
      </label>
      <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>
        Категория
        <select name="category" style={{ width: '100%', padding: 8 }}>
          <option value="bedding">Постельное бельё</option>
          <option value="bath">Полотенца и ванная</option>
          <option value="table">Скатерти для кухни</option>
          <option value="living">Плед и декор</option>
          <option value="beach">Купальники и туники</option>
          <option value="gifts">Подарки</option>
        </select>
      </label>
      <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>
        Цена (руб.)
        <input type="text" name="price" placeholder="или оставьте пустым" style={{ width: '100%', padding: 8 }} />
      </label>
      <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>
        Бренд
        <input type="text" name="brand" placeholder="например, Италия" style={{ width: '100%', padding: 8 }} />
      </label>
      <button type="submit" disabled={status === 'loading'} style={{ padding: '10px 20px', fontSize: 16, cursor: 'pointer' }}>
        {status === 'loading' ? 'Отправляю…' : 'Добавить в каталог'}
      </button>
      {status === 'success' && <p style={{ color: '#C94945', fontWeight: 600 }}>{message}</p>}
      {status === 'error' && <p style={{ color: '#C94945', fontWeight: 600 }}>{message}</p>}
    </form>
  );
}
