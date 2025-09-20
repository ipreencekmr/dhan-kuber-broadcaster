'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import Cookies from 'js-cookie';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    Cookies.remove('auth_token');
    router.push('/login');
  };

  const linkClass = (href) =>
    pathname === href ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
      <div className="container">
        <Link href="/" className="navbar-brand">
          Dhan Kuber
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link href="/" className={linkClass('/')}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/dashboard" className={linkClass('/dashboard')}>
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/marketing" className={linkClass('/marketing')}>
                Marketing
              </Link>
            </li>
            <li className="nav-item">
              <button className="btn btn-outline-light ms-2" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
