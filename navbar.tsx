'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav}>
      <div className={`${styles.navContainer} container`}>
        <Link href="/" className={styles.logo}>
          PT Abner Co.
        </Link>
        <div className={styles.links}>
          <Link href="/" className={`${styles.link} ${pathname === '/' ? styles.active : ''}`}>
            Beranda
          </Link>
          <Link href="/about" className={`${styles.link} ${pathname === '/about' ? styles.active : ''}`}>
            Tentang Kami
          </Link>
          <Link href="/products" className={`${styles.link} ${pathname.startsWith('/products') ? styles.active : ''}`}>
            Produk
          </Link>
        </div>
      </div>
    </nav>
  );
}
