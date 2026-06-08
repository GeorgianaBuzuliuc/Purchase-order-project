'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreatePO() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: 'Services',
  });

  const handleSubmit = async () => {
    await fetch('http://localhost:3001/purchase-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        amount: parseFloat(form.amount),
      }),
    });
    router.push('/');
  };

  return (
    <main style={{ padding: '2rem' }}>
      <h1>I will create a new purchase order</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px' }}>
        <input
          placeholder="Titlu"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />
        <input
          placeholder="Amount"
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
        <button onClick={handleSubmit}>Create purchase order</button>
        <a href="/">Înapoi</a>
      </div>
    </main>
  );
}