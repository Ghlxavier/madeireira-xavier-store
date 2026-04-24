import { NextResponse } from 'next/server';

// Mock data - Reviews dummy que simulam dados do Google Maps
const mockReviews = [
  {
    id: 1,
    author: 'João da Silva',
    rating: 5,
    text: 'Excelente qualidade de madeira! Entrega rápida e atendimento de primeira. Recomendo muito a Madeireira Xavier.',
    photo: 'https://i.pravatar.cc/150?img=1',
    time: '15/04/2024'
  },
  {
    id: 2,
    author: 'Maria Santos',
    rating: 5,
    text: 'Trabalho com a Madeireira Xavier há 5 anos. Nunca decepcionam com a qualidade das madeiras. Ótimos preços!',
    photo: 'https://i.pravatar.cc/150?img=2',
    time: '12/04/2024'
  },
  {
    id: 3,
    author: 'Carlos Oliveira',
    rating: 5,
    text: 'Melhor fornecedor de madeiras nobres que conheço. Pontualidade garantida em todas as entregas.',
    photo: 'https://i.pravatar.cc/150?img=3',
    time: '08/04/2024'
  },
  {
    id: 4,
    author: 'Ana Paula Costa',
    rating: 5,
    text: 'Atendimento excepcional! A equipe técnica é muito prestativa e conhece bem o produto.',
    photo: 'https://i.pravatar.cc/150?img=4',
    time: '03/04/2024'
  },
  {
    id: 5,
    author: 'Roberto Ferreira',
    rating: 5,
    text: 'Variedade de madeiras incríveis. Sempre encontro exatamente o que preciso. Muito bom!',
    photo: 'https://i.pravatar.cc/150?img=5',
    time: '30/03/2024'
  },
  {
    id: 6,
    author: 'Fernanda Gomes',
    rating: 5,
    text: 'Madeiras sustentáveis de qualidade premium. Fico feliz em trabalhar com uma empresa responsável.',
    photo: 'https://i.pravatar.cc/150?img=6',
    time: '25/03/2024'
  }
];

export async function GET() {
  try {
    // Simular delay de API (melhor experiência)
    await new Promise(resolve => setTimeout(resolve, 300));

    return NextResponse.json({
      name: 'Madeireira Xavier',
      rating: 4.9,
      reviews: mockReviews
    });
  } catch (error) {
    console.error('Erro:', error);
    return NextResponse.json(
      { error: 'Erro ao carregar reviews' },
      { status: 500 }
    );
  }
}