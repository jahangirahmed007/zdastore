import Link from 'next/link';
import { ImageProductCard } from './ui';
import goldSwitch from './kZXIdtmnCJJKYTa1N7QkdA-4mlJSGfn2FQ6BhwGdn7VQ68EVIfhbaDQwaADPT90Mz_S-YcDvXB_jLxa05qjerfU7UQSL8Iw-W02fC3I5ZBOfsGyRHVaArTjxO-n5eOCpewhHRiF-xMVhrGl9ChH26iLgGzvjMVeAh_vqHf9W_nGmo_ePtspZ_Yxt5Zqx-L-J.jpeg';
import blackSwitch from './lEqJ3x9FrAEPlvygIuvtDO6LIJ2hRaOTmhOocKgiBsqnJsWOI3U4XK67Gs2boOu26cVpU09-uwK7qk9jbcNMbO5nk1Up3d80r2x7LRzVy1f4DJwNYNqHYWaHotMlhNawQ7PDX8muvcYr-fDF_PRztIfLCFrXP0FWNirtp8omUR2BByL3mixScSgc99jJg-dm.jpeg';
import pakistanCable from './UnXG2q96_gkAPr5FSw1hWfc3TQMkdRSC2R_HBB6eqw9WcnT0RdDhSxeM_FyeRgKMfDIPEi-Y3DTuO7L62l1NXUqo87SrqnuHedKC9WZC9mXIhnazyFDeztuQQ5o8lTtqS0ZUShrcVRH1Q0ysbbNwGCWLjVUIg6OfOEFvW2BuqJedvq5anBFmLKeeZ2AZhQpb.jpeg';
import gfcFan from './gfcfan.jpeg';
import canadianSolar from './canadian.jpeg';

const products = [
  { name: 'Time Star Electrical Sheet', type: 'Switches and sockets', image: goldSwitch },
  { name: 'Time Star Electrical Sheet', type: 'Switches and sockets', image: blackSwitch },
  { name: 'Pakistan Cable', type: 'Electrical cable', image: pakistanCable },
  { name: 'GFC Fan', type: 'Ceiling fan', image: gfcFan },
  { name: 'Canadian Solar', type: 'Solar panel', image: canadianSolar },
];

export default function Home() {
  return <main><section className="hero"><div className="hero-copy"><p className="eyebrow">Solar &amp; electric equipment</p><h1>Power your<br /><em>everyday.</em></h1><p className="hero-text">Reliable electrical products, solar solutions, and trusted service for homes, businesses, and brighter futures.</p><Link className="button" href="/products">Explore products <span>↗</span></Link></div><div className="hero-image"><div className="sun-disc" /><div className="solar-panel"><i /><i /><i /><i /><i /><i /></div><p>SAHAB ZADA / 01</p></div></section><section className="intro"><p className="eyebrow">Why Sahab Zada</p><h2>Quality power.<br /><em>Honest service.</em></h2><p>From everyday electrical essentials to solar equipment, we help Malakwal and beyond stay connected, efficient, and powered with confidence.</p></section><section className="featured"><div className="section-heading"><div><p className="eyebrow">Featured products</p><h2>Trusted for daily life.</h2></div><Link href="/products">View all products ↗</Link></div><div className="image-product-grid">{products.map((product, index) => <ImageProductCard key={`${product.name}-${index}`} {...product} />)}</div></section><section className="quote"><p>“Powering homes,<br /><em>building trust.</em>”</p><span>— Sahab Zada Electric &amp; Electronics Store</span></section></main>;
}
