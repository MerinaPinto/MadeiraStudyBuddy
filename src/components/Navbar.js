'use client'; // This directive is necessary for the Link component

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Study Buddy</h2>
      <ul>
        {/* New link for the Home/Calendar page */}
        <li>
          <Link href="/">
            Home
          </Link>
        </li>
        <hr className="navbar-divider" />
        {/* Existing links for the Mods */}
        <h2>Mods</h2>
        {[1, 2, 3, 4, 5, 6, 7].map((mod) => (
          <li key={mod}>
            <Link href={`/mods/${mod}`}>
              Mod {mod}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}