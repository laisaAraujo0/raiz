import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Plus, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import EventCard from '../components/EventCard';
import Filters from '../components/Filters';
import Pagination from '../components/Pagination';
import EventForm from '../components/EventForm';
import { mockEvents } from '../utils/mockData';

const Complaints = () => {
  const [events, setEvents] = useState(mockEvents);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    categories: ['seguranca', 'infraestrutura', 'saude', 'transporte'], // Default to complaint categories
    neighborhood: '',
    status: ''
  });

  const eventsPerPage = 6;

  // Filter events to show only complaints/problems
  useEffect(() => {
    let filtered = [...events];

    // Only show complaint-type categories
    const complaintCategories = ['seguranca', 'infraestrutura', 'saude', 'transporte', 'meio-ambiente'];
    filtered = filtered.filter(event => complaintCategories.includes(event.category));

    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(searchTerm) ||
        event.description.toLowerCase().includes(searchTerm) ||
        event.location.address.toLowerCase().includes(searchTerm)
      );
    }

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter(event =>
        filters.categories.includes(event.category)
      );
    }

    // Neighborhood filter
    if (filters.neighborhood) {
      filtered = filtered.filter(event =>
        event.location.address.includes(filters.neighborhood)
      );
    }

    // Status filter
    if (filters.status) {
      filtered = filtered.filter(event => event.status === filters.status);
    }

    // Sort by date (newest first)
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    setFilteredEvents(filtered);
    setCurrentPage(1);
  }, [events, filters]);

  // Calculate statistics
  const stats = {
    total: filteredEvents.length,
    pending: filteredEvents.filter(e => e.status === 'pending').length,
    resolved: filteredEvents.filter(e => e.status === 'resolved').length
  };

  // Calculate pagination
  const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);
  const startIndex = (currentPage - 1) * eventsPerPage;
  const endIndex = startIndex + eventsPerPage;
  const currentEvents = filteredEvents.slice(startIndex, endIndex);

  const handleEventClick = (event) => {
    console.log('Event clicked:', event);
  };

  const handleLike = (eventId, isLiked) => {
    setEvents(prevEvents =>
      prevEvents.map(event =>
        event.id === eventId
          ? { ...event, likes: event.likes + (isLiked ? 1 : -1) }
          : event
      )
    );
  };

  const handleComment = (eventId, commentText) => {
    const newComment = {
      id: Date.now(),
      author: 'Usuário Demo',
      text: commentText,
      date: new Date().toISOString()
    };

    setEvents(prevEvents =>
      prevEvents.map(event =>
        event.id === eventId
          ? { ...event, comments: [...event.comments, newComment] }
          : event
      )
    );
  };

  const handleCreateEvent = (newEvent) => {
    setEvents(prevEvents => [newEvent, ...prevEvents]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Reclamações do Bairro
          </h1>
          <p className="text-muted-foreground">
            Reporte problemas urbanos e acompanhe as soluções
          </p>
        </div>
        <Button
          onClick={() => setIsFormOpen(true)}
          className="mt-4 sm:mt-0 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Reportar Problema</span>
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stats.total}</p>
              <p className="text-sm text-muted-foreground">Total de Reclamações</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stats.pending}</p>
              <p className="text-sm text-muted-foreground">Pendentes</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stats.resolved}</p>
              <p className="text-sm text-muted-foreground">Resolvidas</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <Filters filters={filters} onFiltersChange={setFilters} />

      {/* Results Summary */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          {filteredEvents.length === 0 ? (
            'Nenhuma reclamação encontrada'
          ) : (
            `${filteredEvents.length} reclamação${filteredEvents.length !== 1 ? 'ões' : ''} encontrada${filteredEvents.length !== 1 ? 's' : ''}`
          )}
        </p>
      </div>

      {/* Events Grid */}
      {currentEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentEvents.map(event => (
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
          <div className="text-6xl mb-4">🔧</div>
          <h3 className="text-lg font-medium text-foreground mb-2">
            Nenhuma reclamação encontrada
          </h3>
          <p className="text-muted-foreground mb-4">
            Tente ajustar os filtros ou reporte um novo problema
          </p>
          <Button onClick={() => setIsFormOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Reportar Primeiro Problema
          </Button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {/* Information Box */}
      <div className="mt-12 bg-muted p-6 rounded-lg">
        <h3 className="font-semibold text-foreground mb-3">Como Funciona</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
          <div>
            <h4 className="font-medium text-foreground mb-2">1. Reporte o Problema</h4>
            <p>Descreva o problema urbano com detalhes, adicione fotos e localização.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">2. Comunidade Apoia</h4>
            <p>Outros cidadãos podem curtir e comentar para dar visibilidade.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">3. Órgãos Respondem</h4>
            <p>Prefeitura e órgãos competentes são notificados automaticamente.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">4. Problema Resolvido</h4>
            <p>Status é atualizado quando o problema for solucionado.</p>
          </div>
        </div>
      </div>

      {/* Event Form Modal */}
      <EventForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateEvent}
      />
    </div>
  );
};

export default Complaints;
