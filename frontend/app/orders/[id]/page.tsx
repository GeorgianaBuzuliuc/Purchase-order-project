'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function OrderDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<any>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));

    fetch(`http://localhost:3001/purchase-order/${id}`)
      .then(res => res.json())
      .then(data => setOrder(data));
  }, [id]);

  const handleAction = async (action: string) => {
    await fetch(`http://localhost:3001/purchase-order/${id}/${action}`, {
      method: 'PATCH',
    });
    window.location.reload();
  };

  if (!order) return <p>Loading...</p>;

  const canSubmit = user && (user.role === 'creator') && 
    (order.status === 'Draft' || order.status === 'Needs rework');

  const canApprove =
    (user?.role === 'manager' && order.status === 'Pending manager') ||
    (user?.role === 'it_rep' && order.status === 'Pending IT') ||
    (user?.role === 'finance' && order.status === 'Pending Finance');

  return (
    <main style={{ padding: '2rem' }}>
      <h1>{order.title}</h1>
      <p>Amount: {order.amount} USD</p>
      <p>Category: {order.category}</p>
      <p>Status: <strong>{order.status}</strong></p>
      {user && <p>Este logat ca si: {user.name} ({user.role})</p>}
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        {canSubmit && (
          <button onClick={() => handleAction('submit')}>Submit</button>
        )}
        {canSubmit && (
          <a href={`/orders/${id}/edit`}>
            <button>Editează</button>
          </a>
        )}
        {canApprove && (
          <>
            <button onClick={() => handleAction('approve')}>Approve</button>
            <button onClick={() => handleAction('reject')}>Reject</button>
          </>
        )}
      </div>
      <br />
      <a href="/">Înapoi</a>
    </main>
  );
}