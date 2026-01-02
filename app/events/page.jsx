'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiRequest } from '../../utils/api';

export default function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    apiRequest('/events').then(setEvents);
  }, []);

  return (
    <>
      <h2 className="mb-4 fw-bold">📅 Upcoming Events</h2>

      <div className="row">
        {events.map(event => (
          <div key={event.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{event.title}</h5>
                <p className="text-muted">
                  📆 {new Date(event.eventDate).toDateString()}
                </p>

                <Link
                  href={`/events/${event.id}`}
                  className="btn btn-outline-primary btn-sm"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
