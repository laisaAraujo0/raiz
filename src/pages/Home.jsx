import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import EventCard from '../components/EventCard';
import Filters from '../components/Filters';
import Pagination from '../components/Pagination';
import EventForm from '../components/EventForm';
import { mockEvents } from '../utils/mockData';

const Home = () => {
  const [events, setEvents] = useState(mockEvents);
  const [filteredEvents, setFilteredEvents] = useState(mockEvents);
  const [currentPage, setCurrentPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    categories: [],
    neighborhood: '',
    status: ''
  });

  const eventsPerPage = 6;

  // Filter events based on current filters
  useEffect(() => {
    let filtered = [...events];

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
    setCurrentPage(1); // Reset to first page when filters change
  }, [events, filters]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);
  const startIndex = (currentPage - 1) * eventsPerPage;
  const endIndex = startIndex + eventsPerPage;
  const currentEvents = filteredEvents.slice(startIndex, endIndex);

  const handleEventClick = (event) => {
    // In a real app, this would navigate to event detail page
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
            Feed de Eventos
          </h1>
          <p className="text-muted-foreground">
            Acompanhe os eventos e situações da sua comunidade
          </p>
        </div>
        <Button
          onClick={() => setIsFormOpen(true)}
          className="mt-4 sm:mt-0 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Criar Evento</span>
        </Button>
      </div>

      {/* Filters */}
      <Filters filters={filters} onFiltersChange={setFilters} />

      {/* Results Summary */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          {filteredEvents.length === 0 ? (
            'Nenhum evento encontrado'
          ) : (
            `${filteredEvents.length} evento${filteredEvents.length !== 1 ? 's' : ''} encontrado${filteredEvents.length !== 1 ? 's' : ''}`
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
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-lg font-medium text-foreground mb-2">
            Nenhum evento encontrado
          </h3>
          <p className="text-muted-foreground mb-4">
            Tente ajustar os filtros ou criar um novo evento
          </p>
          <Button onClick={() => setIsFormOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Criar Primeiro Evento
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

      {/* Event Form Modal */}
      <EventForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateEvent}
      />
    </div>
  );
};

export default Home;
