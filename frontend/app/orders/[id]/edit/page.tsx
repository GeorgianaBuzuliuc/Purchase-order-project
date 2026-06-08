'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function EditOrder() {
  const params = useParams();
  const id = params.id;
  const router = useRouter();
  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: 'Services',
  });

  useEffect(() => {
    fetch(`http://localhost:3001/purchase-order/${id}`)
      .then(res => res.json())
      .then(data => setForm({
        title: data.title,
        amount: String(data.amount),
        category: data.category,
      }));
  }, [id]);

  const handleSave = async () => {
    await fetch(`http://localhost:3001/purchase-order/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        amount: parseFloat(form.amount),
      }),
    });
    router.push(`/orders/${id}`);
  };

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Edit of purchase order</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px' }}>
        <input
          placeholder="Titlu"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />
        <input
          placeholder="Amount (USD)"
          type="number"
          value={form.amount}
          onChange={e => setForm({ ...form, amount: e.target.value })}
        />
        <select
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
        >
          <option>Services</option>
          <option>Office supplies</option>
          <option>IT equipment</option>
        </select>
        <button onClick={handleSave}>Salvează</button>
        <a href={`/orders/${id}`}>Înapoi</a>
      </div>
    </main>
  );
}