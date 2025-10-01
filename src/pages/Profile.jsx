import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { User, Calendar, Heart, MessageCircle, MapPin, Settings, Edit } from 'lucide-react';
import EventCard from '../components/EventCard';
import { userProfile, mockEvents } from '../utils/mockData';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('events');
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(userProfile);

  // Filter events created by the user (demo: first 3 events)
  const userEvents = mockEvents.slice(0, 3);

  const handleEventClick = (event) => {
    console.log('Event clicked:', event);
  };

  const handleLike = (eventId, isLiked) => {
    console.log('Like event:', eventId, isLiked);
  };

  const handleComment = (eventId, commentText) => {
    console.log('Comment on event:', eventId, commentText);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const tabs = [
    { id: 'events', name: 'Meus Eventos', icon: MapPin },
    { id: 'activity', name: 'Atividade', icon: Heart },
    { id: 'settings', name: 'Configurações', icon: Settings }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <div className="bg-card border border-border rounded-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
          {/* Avatar */}
          <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center">
            <User className="w-12 h-12 text-primary-foreground" />
          </div>

          {/* Profile Info */}
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-2xl font-bold text-foreground">{profile.name}</h1>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center space-x-1"
              >
                <Edit className="w-4 h-4" />
                <span>Editar</span>
              </Button>
            </div>
            <p className="text-muted-foreground mb-3">{profile.email}</p>
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="w-4 h-4 mr-1" />
              <span>Membro desde {formatDate(profile.joinDate)}</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-2xl font-bold text-foreground">{profile.eventsCreated}</p>
              <p className="text-sm text-muted-foreground">Eventos</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{profile.likesReceived}</p>
              <p className="text-sm text-muted-foreground">Curtidas</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{profile.commentsReceived}</p>
              <p className="text-sm text-muted-foreground">Comentários</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border mb-8">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'events' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-foreground">Meus Eventos</h2>
              <p className="text-sm text-muted-foreground">
                {userEvents.length} evento{userEvents.length !== 1 ? 's' : ''} criado{userEvents.length !== 1 ? 's' : ''}
              </p>
            </div>

            {userEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userEvents.map(event => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onEventClick={handleEventClick}
                    onLike={handleLike}
                    onComment={handleComment}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-lg font-medium text-foreground mb-2">
                  Nenhum evento criado ainda
                </h3>
                <p className="text-muted-foreground mb-4">
                  Comece criando seu primeiro evento para a comunidade
                </p>
                <Button>Criar Primeiro Evento</Button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'activity' && (
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-6">Atividade Recente</h2>
            
            <div className="space-y-4">
              {/* Activity Items */}
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                    <Heart className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium">João Santos</span> curtiu seu evento 
                      <span className="font-medium"> "Buraco na Rua Augusta"</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Há 2 horas</p>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                    <MessageCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium">Ana Costa</span> comentou em 
                      <span className="font-medium"> "Buraco na Rua Augusta"</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Há 5 horas</p>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                    <MapPin className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      Você criou o evento <span className="font-medium">"Lâmpadas Queimadas na Av. Paulista"</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Há 1 dia</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-6">Configurações</h2>
            
            <div className="space-y-6">
              {/* Profile Settings */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-medium text-foreground mb-4">Informações do Perfil</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Nome</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      disabled={!isEditing}
                    />
                  </div>
                  {isEditing && (
                    <div className="flex space-x-3">
                      <Button onClick={() => setIsEditing(false)}>Salvar</Button>
                      <Button variant="outline" onClick={() => setIsEditing(false)}>Cancelar</Button>
                    </div>
                  )}
                </div>
              </div>

              {/* Notification Settings */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-medium text-foreground mb-4">Notificações</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Novos comentários</p>
                      <p className="text-sm text-muted-foreground">Receber notificações quando alguém comentar em seus eventos</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Curtidas</p>
                      <p className="text-sm text-muted-foreground">Receber notificações quando alguém curtir seus eventos</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Eventos próximos</p>
                      <p className="text-sm text-muted-foreground">Receber notificações sobre eventos na sua região</p>
                    </div>
                    <input type="checkbox" className="rounded" />
                  </div>
                </div>
              </div>

              {/* Privacy Settings */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-medium text-foreground mb-4">Privacidade</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Perfil público</p>
                      <p className="text-sm text-muted-foreground">Permitir que outros usuários vejam seu perfil</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Mostrar localização</p>
                      <p className="text-sm text-muted-foreground">Exibir sua localização aproximada nos eventos</p>
                    </div>
                    <input type="checkbox" className="rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
