import { MockData } from '@/types/index';

export const mockData: MockData = {
  categories: [
    {
      id: 1,
      name: 'Madeiras Maciças',
      description: 'Madeiras nobres e resistentes',
      icon: '🌳',
    },
    {
      id: 2,
      name: 'Painéis MDF/MDP',
      description: 'Painéis para móveis e acabamentos',
      icon: '📦',
    },
    {
      id: 3,
      name: 'Acabamentos',
      description: 'Ferragens e acessórios',
      icon: '🔧',
    },
    {
      id: 4,
      name: 'Acessórios',
      description: 'Diversos itens complementares',
      icon: '✨',
    },
  ],

  products: [
    {
      id: 1,
      name: 'Compensado Birch 18mm',
      category: 'Painéis MDF/MDP',
      price: 145.0,
      rating: 4.8,
      reviews: 124,
      image: '/images/products/compensado-birch.jpg',
      description: 'Compensado de Birch de alta qualidade, ideal para móveis',
    },
    {
      id: 2,
      name: 'MDF Branco 18mm',
      category: 'Painéis MDF/MDP',
      price: 87.5,
      rating: 4.9,
      reviews: 89,
      image: '/images/products/mdf-branco.jpg',
      description: 'MDF branco para acabamentos e móveis planejados',
    },
    {
      id: 3,
      name: 'Ipê Bruto 2x4',
      category: 'Madeiras Maciças',
      price: 320.0,
      rating: 4.7,
      reviews: 156,
      image: '/images/products/ipe-bruto.jpg',
      description: 'Madeira de Ipê bruta, resistente e durável',
    },
    {
      id: 4,
      name: 'Pinus Seco 1x6',
      category: 'Madeiras Maciças',
      price: 45.0,
      rating: 4.9,
      reviews: 203,
      image: '/images/products/pinus-seco.jpg',
      description: 'Pinus seco, ideal para projetos diversos',
    },
  ],

  testimonials: [
    {
      id: 1,
      name: 'João Silva',
      profession: 'Marceneiro',
      rating: 5,
      text: 'Excelente qualidade de material e entrega super rápida!',
      image: '/images/testimonials/joao.jpg',
    },
    {
      id: 2,
      name: 'Maria Santos',
      profession: 'Construtora XYZ',
      rating: 5,
      text: 'Atendimento perfeito! Material chegou rápido e bem embalado.',
      image: '/images/testimonials/maria.jpg',
    },
    {
      id: 3,
      name: 'Pedro Oliveira',
      profession: 'Designer de Interiores',
      rating: 5,
      text: 'Melhor preço e qualidade, sempre volta tudo perfeito!',
      image: '/images/testimonials/pedro.jpg',
    },
  ],

  differentials: [
    {
      id: 1,
      icon: '🚚',
      title: 'Entrega Rápida',
      description: 'Entrega em 24-48 horas para a região',
    },
    {
      id: 2,
      icon: '✓',
      title: 'Qualidade Garantida',
      description: 'Materiais selecionados com inspeção rigorosa',
    },
    {
      id: 3,
      icon: '💰',
      title: 'Melhor Preço',
      description: 'Melhores preços da região',
    },
    {
      id: 4,
      icon: '🛡️',
      title: 'Pagamento Seguro',
      description: 'Todas as formas de pagamento aceitas',
    },
    {
      id: 5,
      icon: '👥',
      title: 'Suporte Personalizado',
      description: 'Atendimento via WhatsApp 24/7',
    },
    {
      id: 6,
      icon: '📍',
      title: 'Local e Confiável',
      description: 'Estamos aqui há 20 anos na região',
    },
  ],

  contact: {
    phone: '(11) 3456-7890',
    whatsapp: '(11) 99876-5432',
    email: 'contato@madeireiraxavier.com.br',
    address: 'Rua das Madeiras, 123 - São Paulo, SP',
    hours: 'Seg-Sex: 7h às 18h | Sab: 8h às 13h',
  },

  aboutUs: {
    title: 'Madeireira Xavier',
    subtitle: 'Qualidade e confiança há 20 anos',
    description:
      'Somos uma madeireira com tradição em fornecer materiais de alta qualidade para marceneiros, construtoras e decoradores da região. Nossa missão é ser o fornecedor de confiança para seus projetos.',
    image: '/images/about/madeireira.jpg',
  },
};