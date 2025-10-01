import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { List, Map as MapIcon, Plus } from 'lucide-react';
import Map from '../components/Map';
import EventCard from '../components/EventCard';
import Filters from '../components/Filters';
import EventForm from '../components/EventForm';
import { mockEvents } from '../utils/mockData';

const MapView = () => {
  const [events, setEvents] = useState(mockEvents);
  const [filteredEvents, setFilteredEvents] = useState(mockEvents);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showSidebar, setShowSidebar] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    categories: [],
    neighborhood: '',
    status: ''
  });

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
  }, [events, filters]);

  const handleEventClick = (event) => {
    setSelectedEvent(event);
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
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="bg-background border-b border-border p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-foreground">Mapa de Eventos</h1>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSidebar(!showSidebar)}
              className="flex items-center space-x-2"
            >
              {showSidebar ? <MapIcon className="w-4 h-4" /> : <List className="w-4 h-4" />}
              <span>{showSidebar ? 'Ocultar Lista' : 'Mostrar Lista'}</span>
            </Button>
          </div>
          <Button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Criar Evento</span>
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        {showSidebar && (
          <div className="w-full md:w-96 bg-background border-r border-border flex flex-col">
            {/* Filters */}
            <div className="p-4 border-b border-border">
              <Filters filters={filters} onFiltersChange={setFilters} />
            </div>

            {/* Events List */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="mb-4">
                <p className="text-sm text-muted-foreground">
                  {filteredEvents.length} evento{filteredEvents.length !== 1 ? 's' : ''} no mapa
                </p>
              </div>

              {filteredEvents.length > 0 ? (
                <div className="space-y-4">
                  {filteredEvents.map(event => (
                    <div
                      key={event.id}
                      className={`cursor-pointer transition-all ${
                        selectedEvent?.id === event.id 
                          ? 'ring-2 ring-primary rounded-lg' 
                          : ''
                      }`}
                      onClick={() => handleEventClick(event)}
                    >
                      <EventCard
                        event={event}
                        onEventClick={handleEventClick}
                        onLike={handleLike}
                        onComment={handleComment}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">🔍</div>
                  <h3 className="font-medium text-foreground mb-2">
                    Nenhum evento encontrado
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Tente ajustar os filtros
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Map */}
        <div className="flex-1">
          <Map
            events={filteredEvents}
            onEventClick={handleEventClick}
            selectedEvent={selectedEvent}
          />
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

export default MapView;
