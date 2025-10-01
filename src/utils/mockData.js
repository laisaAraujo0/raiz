// Mock data para o Mapa da Realidade

export const categories = [
  { id: 'seguranca', name: 'Segurança', color: '#EF4444', icon: '🚨' },
  { id: 'infraestrutura', name: 'Infraestrutura', color: '#F59E0B', icon: '🏗️' },
  { id: 'meio-ambiente', name: 'Meio Ambiente', color: '#10B981', icon: '🌱' },
  { id: 'transporte', name: 'Transporte', color: '#3B82F6', icon: '🚌' },
  { id: 'saude', name: 'Saúde', color: '#8B5CF6', icon: '🏥' },
  { id: 'educacao', name: 'Educação', color: '#F97316', icon: '📚' },
  { id: 'lazer', name: 'Lazer', color: '#06B6D4', icon: '🎪' },
  { id: 'outros', name: 'Outros', color: '#6B7280', icon: '📝' }
];

export const mockEvents = [
  {
    id: 1,
    title: 'Buraco na Rua Augusta',
    description: 'Grande buraco na pista que está causando acidentes e danificando veículos. Precisa de reparo urgente.',
    category: 'infraestrutura',
    location: { lat: -23.5505, lng: -46.6333, address: 'Rua Augusta, 1200 - Consolação, São Paulo' },
    author: 'Maria Silva',
    date: '2024-10-01T10:30:00Z',
    likes: 23,
    comments: [
      { id: 1, author: 'João Santos', text: 'Passei por lá ontem, realmente está perigoso!', date: '2024-10-01T11:00:00Z' },
      { id: 2, author: 'Ana Costa', text: 'Já reportei para a prefeitura também', date: '2024-10-01T12:15:00Z' }
    ],
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    status: 'pending'
  },
  {
    id: 2,
    title: 'Assalto na Estação Sé',
    description: 'Presenciei um assalto próximo à estação Sé do metrô. Aumentar a segurança na região seria importante.',
    category: 'seguranca',
    location: { lat: -23.5505, lng: -46.6342, address: 'Praça da Sé - Centro, São Paulo' },
    author: 'Carlos Oliveira',
    date: '2024-09-30T18:45:00Z',
    likes: 45,
    comments: [
      { id: 3, author: 'Fernanda Lima', text: 'Que situação terrível! Espero que esteja bem.', date: '2024-09-30T19:00:00Z' }
    ],
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop',
    status: 'pending'
  },
  {
    id: 3,
    title: 'Lâmpadas Queimadas na Av. Paulista',
    description: 'Várias lâmpadas da iluminação pública estão queimadas, deixando a calçada muito escura à noite.',
    category: 'infraestrutura',
    location: { lat: -23.5618, lng: -46.6565, address: 'Av. Paulista, 1000 - Bela Vista, São Paulo' },
    author: 'Roberto Ferreira',
    date: '2024-09-29T20:15:00Z',
    likes: 18,
    comments: [],
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=400&h=300&fit=crop',
    status: 'pending'
  },
  {
    id: 4,
    title: 'Árvore Caída no Ibirapuera',
    description: 'Uma árvore grande caiu no parque após a chuva de ontem, bloqueando uma das trilhas principais.',
    category: 'meio-ambiente',
    location: { lat: -23.5873, lng: -46.6573, address: 'Parque Ibirapuera - Vila Mariana, São Paulo' },
    author: 'Lucia Mendes',
    date: '2024-09-28T08:30:00Z',
    likes: 31,
    comments: [
      { id: 4, author: 'Pedro Alves', text: 'Vi isso também! Espero que removam logo.', date: '2024-09-28T09:00:00Z' }
    ],
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
    status: 'resolved'
  },
  {
    id: 5,
    title: 'Ônibus Quebrado na Marginal',
    description: 'Ônibus da linha 875 quebrou na Marginal Tietê, causando congestionamento no trânsito.',
    category: 'transporte',
    location: { lat: -23.5186, lng: -46.6094, address: 'Marginal Tietê - Barra Funda, São Paulo' },
    author: 'Sandra Rodrigues',
    date: '2024-09-27T16:20:00Z',
    likes: 12,
    comments: [],
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop',
    status: 'resolved'
  },
  {
    id: 6,
    title: 'Festa Comunitária na Vila Madalena',
    description: 'Evento positivo! Festa comunitária organizada pelos moradores com música e comida local.',
    category: 'lazer',
    location: { lat: -23.5505, lng: -46.6914, address: 'Rua Harmonia - Vila Madalena, São Paulo' },
    author: 'Miguel Torres',
    date: '2024-09-26T14:00:00Z',
    likes: 67,
    comments: [
      { id: 5, author: 'Carla Souza', text: 'Que legal! Adorei a iniciativa dos moradores.', date: '2024-09-26T15:30:00Z' },
      { id: 6, author: 'Bruno Silva', text: 'Participei! Foi muito divertido.', date: '2024-09-26T16:00:00Z' }
    ],
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=300&fit=crop',
    status: 'resolved'
  },
  {
    id: 7,
    title: 'Falta de Médicos no Posto de Saúde',
    description: 'O posto de saúde da região está com poucos médicos, causando filas enormes e demora no atendimento.',
    category: 'saude',
    location: { lat: -23.5629, lng: -46.6544, address: 'Rua Dr. Vila Nova - República, São Paulo' },
    author: 'Helena Castro',
    date: '2024-09-25T09:45:00Z',
    likes: 89,
    comments: [
      { id: 7, author: 'José Lima', text: 'Situação crítica mesmo. Precisamos de mais profissionais.', date: '2024-09-25T10:15:00Z' }
    ],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop',
    status: 'pending'
  },
  {
    id: 8,
    title: 'Escola Precisa de Reformas',
    description: 'A escola municipal está com problemas na estrutura, telhado com goteiras e salas mal conservadas.',
    category: 'educacao',
    location: { lat: -23.5489, lng: -46.6388, address: 'Rua da Consolação, 500 - Consolação, São Paulo' },
    author: 'Patricia Gomes',
    date: '2024-09-24T13:20:00Z',
    likes: 54,
    comments: [],
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=300&fit=crop',
    status: 'pending'
  }
];

export const neighborhoods = [
  'Centro', 'Vila Madalena', 'Consolação', 'Bela Vista', 'Vila Mariana',
  'Barra Funda', 'República', 'Liberdade', 'Jardins', 'Moema'
];

export const userProfile = {
  name: 'Usuário Demo',
  email: 'usuario@exemplo.com',
  joinDate: '2024-01-15',
  eventsCreated: 3,
  likesReceived: 45,
  commentsReceived: 12
};
