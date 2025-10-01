import { Button } from '@/components/ui/button';
import { MapPin, Users, Heart, Shield, Zap, Globe } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Mapeamento Colaborativo',
      description: 'Registre eventos e situações urbanas com localização precisa para criar um mapa vivo da sua cidade.'
    },
    {
      icon: Users,
      title: 'Comunidade Ativa',
      description: 'Conecte-se com outros cidadãos, compartilhe experiências e trabalhem juntos por melhorias.'
    },
    {
      icon: Heart,
      title: 'Engajamento Social',
      description: 'Curta, comente e apoie as causas que importam para você e sua comunidade.'
    },
    {
      icon: Shield,
      title: 'Moderação Responsável',
      description: 'Sistema de moderação para garantir conteúdo relevante e combater informações falsas.'
    },
    {
      icon: Zap,
      title: 'Resposta Rápida',
      description: 'Notificação automática para órgãos competentes acelera a resolução de problemas.'
    },
    {
      icon: Globe,
      title: 'Acessibilidade Total',
      description: 'Interface inclusiva com suporte a modo escuro e navegação por teclado.'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Usuários Ativos' },
    { number: '25K+', label: 'Eventos Registrados' },
    { number: '85%', label: 'Taxa de Resolução' },
    { number: '50+', label: 'Bairros Cobertos' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
          <MapPin className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Mapa da Realidade
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
          Uma plataforma comunitária digital que permite aos cidadãos registrar, visualizar e 
          interagir com eventos do cotidiano urbano, criando uma ferramenta colaborativa de 
          mapeamento da realidade.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg">Começar Agora</Button>
          <Button variant="outline" size="lg">Ver Demonstração</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <p className="text-3xl font-bold text-primary mb-2">{stat.number}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Como Funciona
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nossa plataforma oferece ferramentas poderosas para fortalecer a participação 
            cidadã e melhorar a qualidade de vida urbana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-card border border-border rounded-lg p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mission */}
      <div className="bg-muted rounded-lg p-8 mb-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Nossa Missão</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Democratizar a participação cidadã através da tecnologia, criando pontes entre 
            a comunidade e o poder público para construir cidades mais inteligentes, 
            inclusivas e responsivas às necessidades reais dos cidadãos.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Transparência</h3>
              <p className="text-sm text-muted-foreground">
                Informações claras e acessíveis sobre problemas urbanos e suas soluções.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Colaboração</h3>
              <p className="text-sm text-muted-foreground">
                Unindo cidadãos, organizações e governo em prol do bem comum.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Impacto</h3>
              <p className="text-sm text-muted-foreground">
                Resultados concretos que melhoram a qualidade de vida urbana.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Technology */}
      <div className="mb-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Tecnologia Inclusiva</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Desenvolvido com as melhores práticas de acessibilidade e experiência do usuário.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-3">Acessibilidade WCAG 2.1 AA</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Navegação por teclado completa</li>
              <li>• Suporte a leitores de tela</li>
              <li>• Alto contraste e cores acessíveis</li>
              <li>• Textos alternativos em imagens</li>
            </ul>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-3">Design Responsivo</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Otimizado para mobile e desktop</li>
              <li>• Modo escuro/claro automático</li>
              <li>• Interface intuitiva e moderna</li>
              <li>• Carregamento rápido e eficiente</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="bg-card border border-border rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-foreground mb-4">Junte-se à Comunidade</h2>
        <p className="text-lg text-muted-foreground mb-6">
          Faça parte da transformação urbana. Sua voz importa e pode fazer a diferença.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg">Criar Conta Gratuita</Button>
          <Button variant="outline" size="lg">Contatar Suporte</Button>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Desenvolvido com ❤️ para fortalecer a democracia participativa
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
