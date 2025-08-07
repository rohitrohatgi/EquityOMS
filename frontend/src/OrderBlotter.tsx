import React, { useEffect, useState } from 'react';

export type Order = {
  id?: number;
  symbol: string;
  quantity: number;
  price: number;
  side: 'BUY' | 'SELL';
  status?: string;
  createdAt?: string;
  updatedAt?: string;
};

const API_URL = 'http://localhost:8080/api/orders';

const OrderBlotter: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState('');
  const [sortBy, setSortBy] = useState('id');
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [form, setForm] = useState<Order>({ symbol: '', quantity: 0, price: 0, side: 'BUY' });

  const fetchOrders = async () => {
    const params = new URLSearchParams({ sortBy, order });
    if (filter) params.append('symbol', filter);
    const res = await fetch(`${API_URL}?${params}`);
    setOrders(await res.json());
  };

  useEffect(() => { fetchOrders(); }, [filter, sortBy, order]);

  const handleEdit = (order: Order) => setEditingOrder(order);
  const handleDelete = async (id?: number) => {
    if (!id) return;
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchOrders();
  };
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingOrder) {
      await fetch(`${API_URL}/${editingOrder.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } else {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    }
    setForm({ symbol: '', quantity: 0, price: 0, side: 'BUY' });
    setEditingOrder(null);
    fetchOrders();
  };
  useEffect(() => {
    if (editingOrder) setForm(editingOrder);
  }, [editingOrder]);

  return (
    <div>
      <h2>Order Blotter</h2>
      <div>
        <input placeholder="Filter by symbol" value={filter} onChange={e => setFilter(e.target.value)} />
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="id">ID</option>
          <option value="symbol">Symbol</option>
          <option value="quantity">Quantity</option>
          <option value="price">Price</option>
          <option value="side">Side</option>
          <option value="status">Status</option>
        </select>
        <select value={order} onChange={e => setOrder(e.target.value as 'asc' | 'desc')}>
          <option value="asc">Asc</option>
          <option value="desc">Desc</option>
        </select>
      </div>
      <form onSubmit={handleSubmit} style={{ margin: '1em 0' }}>
        <input name="symbol" placeholder="Symbol" value={form.symbol} onChange={handleFormChange} required />
        <input name="quantity" type="number" placeholder="Quantity" value={form.quantity} onChange={handleFormChange} required />
        <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleFormChange} required />
        <select name="side" value={form.side} onChange={handleFormChange} required>
          <option value="BUY">BUY</option>
          <option value="SELL">SELL</option>
        </select>
        <button type="submit">{editingOrder ? 'Update' : 'Create'} Order</button>
        {editingOrder && <button type="button" onClick={() => { setEditingOrder(null); setForm({ symbol: '', quantity: 0, price: 0, side: 'BUY' }); }}>Cancel</button>}
      </form>
      <table border={1} cellPadding={5} style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Symbol</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Side</th>
            <th>Status</th>
            <th>Created At</th>
            <th>Updated At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.symbol}</td>
              <td>{order.quantity}</td>
              <td>{order.price}</td>
              <td>{order.side}</td>
              <td>{order.status}</td>
              <td>{order.createdAt}</td>
              <td>{order.updatedAt}</td>
              <td>
                <button onClick={() => handleEdit(order)}>Edit</button>
                <button onClick={() => handleDelete(order.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderBlotter;
