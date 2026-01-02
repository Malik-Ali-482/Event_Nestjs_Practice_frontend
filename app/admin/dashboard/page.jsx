'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from '../../../utils/api';

export default function AdminDashboard() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    const payload = JSON.parse(atob(token.split('.')[1]));
    if (payload.role !== 'admin') {
      router.push('/');
    }
  }, []);

  async function createEvent() {
    setError('');

    if (!title || !date) {
      setError('Please fill all fields');
      return;
    }

    const res = await apiRequest('/events', 'POST', {
      title,
      description: 'Admin created event',
      eventDate: date,
    });

    if (res?.id) {
      alert('Event created successfully');
      setTitle('');
      setDate('');
    } else {
      setError('Failed to create event');
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow-lg border-0">
          <div className="card-body p-4">
            <h3 className="mb-4">🛠 Admin Dashboard</h3>

            <input
              className="form-control mb-3"
              placeholder="Event Title"
              onChange={e => setTitle(e.target.value)}
            />

            <input
              type="date"
              className="form-control mb-4"
              onChange={e => setDate(e.target.value)}
            />

            <button className="btn btn-primary w-100" onClick={createEvent}> 
              Create Event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
