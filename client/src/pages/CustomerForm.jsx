import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';

const CustomerForm = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      API.get(`/customers`).then(res => {
        const customer = res.data.find(c => c._id === id);
        if (customer) setForm(customer);
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (id) {
      await API.put(`/customers/${id}`, form);
    } else {
      await API.post('/customers', form);
    }
    navigate('/');
  };

  return (
    <div>
      <Navbar />
      <h2>{id ? 'Edit' : 'Add'} Customer</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
        <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default CustomerForm;