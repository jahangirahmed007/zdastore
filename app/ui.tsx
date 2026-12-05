import Link from 'next/link';
import Image, { StaticImageData } from 'next/image';

export function Header() {
  return <header className="site-header"><div className="brand-mark">ϟ</div><Link className="logo" href="/"><strong>SAHAB ZADA</strong><span>ELECTRIC &amp; ELECTRONICS STORE</span></Link><nav><Link href="/products">Products</Link><Link href="/about">About us</Link><Link href="/contact">Contact</Link></nav></header>;
}

export function Footer() { return <footer className="site-footer"><p>⌖ &nbsp; Shop Near Water Tank, Police Station Road, Malakwal City, Distt. M.B.Din</p><p>☎ &nbsp; 0345-5763374</p></footer>; }

export function ImageProductCard({ name, type, image }: { name: string; type: string; image: StaticImageData }) {
  return <article className="image-product-card"><div className="image-product-art"><Image src={image} alt={name} fill sizes="(max-width: 700px) 100vw, 33vw" /></div><div className="product-info"><div><h3>{name}</h3><p>{type}</p></div></div></article>;
}
