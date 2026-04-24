interface ProdutoPageProps {
  params: {
    id: string;
  };
}

export default function ProdutoPage({ params }: ProdutoPageProps) {
  return (
    <main>
      <h1>Produto #{params.id}</h1>
      <p>Página de produto em desenvolvimento...</p>
    </main>
  );
}