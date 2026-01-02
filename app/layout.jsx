import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import Navbar from './components/Navbar';

export const metadata = {
  title: 'Event Registration System',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-light">
        <Navbar />
        <main className="container py-4">
          {children}
        </main>
      </body>
    </html>
  );
}