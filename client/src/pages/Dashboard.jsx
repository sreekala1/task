import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const [customers, setCustomers] = useState([]);

  const loadData = async () => {
    const res = await API.get('/customers');
    setCustomers(res.data);
  };

  const deleteCustomer = async (id) => {
    await API.delete(`/customers/${id}`);
    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <Navbar />
      <h2>Customers</h2>
      {customers.map((c) => (
        <div key={c._id}>
          <h4>{c.name}</h4>
          <p>{c.email} | {c.phone}</p>
          <p>{c.address}</p>
          <Link to={`/edit/${c._id}`}>Edit</Link> | 
          <button onClick={() => deleteCustomer(c._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;