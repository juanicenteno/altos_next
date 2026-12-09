import Image from 'next/image';

export default function PageHead({ title, intro, img, alt = '' }: { title: string; intro?: string; img: string; alt?: string }) {
  return (
    <section className="pagehead">
      <Image src={img} alt={alt} fill priority sizes="100vw" />
      <div className="pagehead-in"><h1>{title}</h1>{intro && <p>{intro}</p>}</div>
    </section>
  );
}
