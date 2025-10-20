import { products } from '@/app/lib/data';
import { notFound } from 'next/navigation';
import styles from './page.module.css';
import Link from 'next/link';
import type { Metadata } from 'next';

// Fungsi untuk generate metadata dinamis
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) {
    return {
      title: 'Produk Tidak Ditemukan'
    }
  }
  return {
    title: `${product.name} | PT Abner Company`,
    description: product.description,
  }
}

// Fungsi untuk generate halaman statis saat build
export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container">
       <Link href="/products" className={styles.backLink}>← Kembali ke Produk</Link>
      <div className={styles.productLayout}>
        <div className={styles.imagePlaceholder}>
          <h1>{product.category}</h1>
        </div>
        <div className={styles.details}>
          <h1 className={styles.productName}>{product.name}</h1>
          <p className={styles.price}>{product.price}</p>
          <p className={styles.description}>{product.description}</p>
          
          <div className={styles.specs}>
            <h3>Spesifikasi Utama</h3>
            <ul>
              {product.specs.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}