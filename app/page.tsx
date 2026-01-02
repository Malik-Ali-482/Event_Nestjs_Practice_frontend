import Link from 'next/link';

export default function Home() {
  return (
    <div className="container text-center mt-5">
      <h1 className="mb-4">🎟 Event Registration System</h1>

      <div className="d-grid gap-3 col-6 mx-auto">
        <Link href="/events" className="btn btn-primary">
          View Events
        </Link>

        <Link href="/login" className="btn btn-outline-secondary">
          Login
        </Link>

        <Link href="/register" className="btn btn-outline-success">
          Register
        </Link>
      </div>
    </div>
  );
}
