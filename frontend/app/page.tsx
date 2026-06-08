'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/purchase-order')
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Purchase orders</h1>
      <a href="/create">+ create a new purchase order</a>
      <table border={1} style={{ marginTop: '1rem', width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Status</th>
            <th>Actiuni</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order: any) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.title}</td>
              <td>{order.amount}</td>
              <td>{order.category}</td>
              <td>{order.status}</td>
              <td>
                <a href={`/orders/${order.id}`}>Vezi detalii</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}