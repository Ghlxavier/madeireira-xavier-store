import { notFound } from 'next/navigation';
import Image from 'next/image';
import styles from './page.module.css';

type Spec = {
  name: string;
  value: string;
};

type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  mainImage: string;
  gallery: string[];
  description: string;
  specs: Spec[];
};

const names = [
  'Cedro',
  'Ipê',
  'Jatobá',
  'Mogno',
  'Pinus',
  'Eucalipto',
  'MDF',
  'Compensado',
  'OSB',
  'Freijó',
  'Tauari',
  'Cumaru',
  'Garapeira'
];

const products: Product[] = names.map((name, index) => {
  const id = index + 1;
  const category = id <= 6 || id > 9 ? 'Madeira Nobre' : 'Chapa de Madeira';
  const price = `R$ ${(150 + id * 10)},00/m²`;
  const mainImage = `https://picsum.photos/seed/${encodeURIComponent(name)}/800/600`;
  const gallery = Array.from({ length: 3 }, (_, i) =>
    `https://picsum.photos/400/300?random=${id * 10 + i + 1}`
  );
  const description = `A madeira ${name} é amplamente utilizada na construção civil e no mobiliário devido à sua alta resistência, durabilidade e estética única. Ideal para pisos, decks, móveis e estruturas. Disponível em diversas dimensões e acabamentos para atender seus projetos.`;
  const specs: Spec[] = [
    { name: 'Densidade', value: `${500 + id * 20} kg/m³` },
    { name: 'Origem', value: 'América do Sul' },
    { name: 'Uso Recomendado', value: id <= 6 ? 'Interno/Externo' : 'Interno' },
    { name: 'Secagem', value: 'Forno' }
  ];

  return { id, name, category, price, mainImage, gallery, description, specs };
});

export default function Page({ params }: { params: { id: string } }) {
  const id = parseInt(params.id, 10);
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <main className={styles.container}>
      <section className={styles.hero}>
        <h1 className={styles.title}>{product.name}</h1>
        <div className={styles.meta}>
          <span className={styles.category}>{product.category}</span>
          <span className={styles.price}>{product.price}</span>
        </div>
      </section>

      <div className={styles.mainImage}>
        <Image
          src={product.mainImage}
          alt={product.name}
          fill
          sizes="100vw"
          priority
        />
      </div>

      <section className={styles.gallery}>
        <h2 className={styles.sectionTitle}>Galeria de Imagens</h2>
        <div className={styles.galleryGrid}>
          {product.gallery.map((img, i) => (
            <div key={i} className={styles.galleryImage}>
              <Image
                src={img}
                alt={`${product.name} - Imagem ${i + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.description}>
        <h2 className={styles.sectionTitle}>Descrição</h2>
        <div className={styles.descText}>{product.description}</div>
      </section>

      <section className={styles.specs}>
        <h2 className={styles.sectionTitle}>Especificações Técnicas</h2>
        <div className={styles.specGrid}>
          {product.specs.map((spec, i) => (
            <div key={i} className={styles.specItem}>
              <strong>{spec.name}:</strong> {spec.value}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}