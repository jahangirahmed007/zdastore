import { ImageProductCard } from '../ui';
import Image, { StaticImageData } from 'next/image';
import canadian from '../canadian.jpeg';
import jinko from '../Jinko.jpeg';
import longi from '../Longi.jpeg';
import zaShine from '../zashine.jpeg';
import gfcFan from '../gfcfan.jpeg';
import blackFan from '../fanblack.jpeg';
import royalFan from '../royalfan.jpeg';
import goldSwitch from '../kZXIdtmnCJJKYTa1N7QkdA-4mlJSGfn2FQ6BhwGdn7VQ68EVIfhbaDQwaADPT90Mz_S-YcDvXB_jLxa05qjerfU7UQSL8Iw-W02fC3I5ZBOfsGyRHVaArTjxO-n5eOCpewhHRiF-xMVhrGl9ChH26iLgGzvjMVeAh_vqHf9W_nGmo_ePtspZ_Yxt5Zqx-L-J.jpeg';
import blackSwitch from '../lEqJ3x9FrAEPlvygIuvtDO6LIJ2hRaOTmhOocKgiBsqnJsWOI3U4XK67Gs2boOu26cVpU09-uwK7qk9jbcNMbO5nk1Up3d80r2x7LRzVy1f4DJwNYNqHYWaHotMlhNawQ7PDX8muvcYr-fDF_PRztIfLCFrXP0FWNirtp8omUR2BByL3mixScSgc99jJg-dm.jpeg';
import pakistanCable from '../UnXG2q96_gkAPr5FSw1hWfc3TQMkdRSC2R_HBB6eqw9WcnT0RdDhSxeM_FyeRgKMfDIPEi-Y3DTuO7L62l1NXUqo87SrqnuHedKC9WZC9mXIhnazyFDeztuQQ5o8lTtqS0ZUShrcVRH1Q0ysbbNwGCWLjVUIg6OfOEFvW2BuqJedvq5anBFmLKeeZ2AZhQpb.jpeg';

const brands = [
  { category: 'Fans', names: ['GFC Fan', 'PAK Fan', 'Sohrab Fan', 'Oriel Fan', 'Master Dise Fan'] },
  { category: 'Electrical Sheets', names: ['Time Star'] },
  { category: 'Cable', names: ['Pakistan Cable'] },
  { category: 'Lights', names: ['Max Light', 'Mr Light'] },
  { category: 'Solar Panels', names: ['Jinko Solar', 'Canadian Solar', 'Longi Solar', 'Aiko Solar', 'ZA Shine'] },
];

const solarProducts: { name: string; image: StaticImageData }[] = [
  { name: 'Canadian Solar', image: canadian },
  { name: 'Jinko Solar', image: jinko },
  { name: 'Longi Solar', image: longi },
  { name: 'ZA Shine', image: zaShine },
];

const fanProducts: { name: string; image: StaticImageData }[] = [
  { name: 'GFC Fan', image: gfcFan },
  { name: 'GFC Fan', image: blackFan },
  { name: 'Royal Fan', image: royalFan },
];

const electricalProducts = [
  { name: 'Time Star Electrical Sheet', type: 'Switches and sockets', image: goldSwitch },
  { name: 'Time Star Electrical Sheet', type: 'Switches and sockets', image: blackSwitch },
  { name: 'Pakistan Cable', type: 'Electrical cable', image: pakistanCable },
];

export default function Products() { return <main className="page"><div className="page-intro"><p className="eyebrow">Our products</p><h1>Quality for<br /><em>every need.</em></h1><p>Fans, electrical supplies, lighting, and solar equipment from trusted brands.</p></div><section className="electrical-products"><p className="eyebrow">Sockets &amp; cable</p><h2>Everyday<br /><em>essentials.</em></h2><div className="image-product-grid">{electricalProducts.map((product, index) => <ImageProductCard key={`${product.name}-${index}`} {...product} />)}</div></section><section className="fan-products"><p className="eyebrow">Fans</p><h2>Fresh air.<br /><em>Reliable comfort.</em></h2><div className="fan-grid">{fanProducts.map((product) => <article className="fan-card" key={product.name}><div className="fan-image"><Image src={product.image} alt={`${product.name} ceiling fan`} fill sizes="(max-width: 700px) 100vw, 33vw" /></div><h3>{product.name}</h3><p>Ceiling fan</p></article>)}</div></section><section className="solar-products"><p className="eyebrow">Solar products</p><h2>Power from<br /><em>the sun.</em></h2><div className="solar-grid">{solarProducts.map((product) => <article className="solar-card" key={product.name}><div className="solar-image"><Image src={product.image} alt={`${product.name} solar panel`} fill sizes="(max-width: 700px) 100vw, 25vw" /></div><h3>{product.name}</h3><p>Solar panel</p></article>)}</div></section><section className="brands"><p className="eyebrow">Brands we carry</p><h2>Trusted names.<br /><em>Reliable products.</em></h2><div className="brand-grid">{brands.map((brand) => <article className="brand-group" key={brand.category}><h3>{brand.category}</h3><ul>{brand.names.map((name) => <li key={name}>{name}</li>)}</ul></article>)}</div></section></main>; }
