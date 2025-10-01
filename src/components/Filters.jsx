import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Search, Filter, X } from 'lucide-react';
import { categories, neighborhoods } from '../utils/mockData';

const Filters = ({ filters, onFiltersChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchTerm, setSearchTerm] = useState(filters.search || '');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onFiltersChange({ ...filters, search: value });
  };

  const handleCategoryChange = (categoryId) => {
    const newCategories = filters.categories.includes(categoryId)
      ? filters.categories.filter(id => id !== categoryId)
      : [...filters.categories, categoryId];
    
    onFiltersChange({ ...filters, categories: newCategories });
  };

  const handleNeighborhoodChange = (neighborhood) => {
    onFiltersChange({ 
      ...filters, 
      neighborhood: filters.neighborhood === neighborhood ? '' : neighborhood 
    });
  };

  const handleStatusChange = (status) => {
    onFiltersChange({ 
      ...filters, 
      status: filters.status === status ? '' : status 
    });
  };

  const clearFilters = () => {
    setSearchTerm('');
    onFiltersChange({
      search: '',
      categories: [],
      neighborhood: '',
      status: ''
    });
  };

  const hasActiveFilters = filters.search || filters.categories.length > 0 || 
                          filters.neighborhood || filters.status;

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <input
          type="text"
          placeholder="Buscar eventos..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full pl-10 pr-4 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Filter Toggle */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center space-x-2"
        >
          <Filter className="w-4 h-4" />
          <span>Filtros Avançados</span>
        </Button>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            onClick={clearFilters}
            className="flex items-center space-x-2 text-muted-foreground"
          >
            <X className="w-4 h-4" />
            <span>Limpar</span>
          </Button>
        )}
      </div>

      {/* Expanded Filters */}
      {isExpanded && (
        <div className="mt-4 space-y-4">
          {/* Categories */}
          <div>
            <h4 className="font-medium mb-2">Categorias</h4>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={filters.categories.includes(category.id) ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleCategoryChange(category.id)}
                  className="flex items-center space-x-1"
                >
                  <span>{category.icon}</span>
                  <span>{category.name}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Neighborhoods */}
          <div>
            <h4 className="font-medium mb-2">Bairro</h4>
            <div className="flex flex-wrap gap-2">
              {neighborhoods.map((neighborhood) => (
                <Button
                  key={neighborhood}
                  variant={filters.neighborhood === neighborhood ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleNeighborhoodChange(neighborhood)}
                >
                  {neighborhood}
                </Button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div>
            <h4 className="font-medium mb-2">Status</h4>
            <div className="flex gap-2">
              <Button
                variant={filters.status === 'pending' ? "default" : "outline"}
                size="sm"
                onClick={() => handleStatusChange('pending')}
              >
                Pendente
              </Button>
              <Button
                variant={filters.status === 'resolved' ? "default" : "outline"}
                size="sm"
                onClick={() => handleStatusChange('resolved')}
              >
                Resolvido
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Filters;
