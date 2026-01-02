'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { apiRequest } from '../../../utils/api';

export default function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    apiRequest(`/events/${id}`).then(setEvent);
  }, [id]);

  async function register() {
    await apiRequest('/registrations', 'POST', { eventId: id });
    alert('You are registered!');
  }

  if (!event) return null;

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card shadow">
          <div className="card-body p-4">
            <h2 className="mb-3">{event.title}</h2>
            <p className="text-muted">
              📆 {new Date(event.eventDate).toDateString()}
            </p>

            <p className="mb-4">{event.description}</p>

            <button className="btn btn-success btn-lg" onClick={register}>
              Register for Event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
