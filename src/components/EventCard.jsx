import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle, MapPin, Calendar, User, Flag } from 'lucide-react';
import { categories } from '../utils/mockData';

const EventCard = ({ event, onEventClick, onLike, onComment }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');

  const category = categories.find(cat => cat.id === event.category);
  
  const handleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    onLike && onLike(event.id, !isLiked);
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      onComment && onComment(event.id, newComment);
      setNewComment('');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div 
      className="bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => onEventClick && onEventClick(event)}
    >
      {/* Image */}
      {event.image && (
        <div className="aspect-video w-full overflow-hidden">
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span 
              className="px-2 py-1 rounded-full text-xs font-medium text-white"
              style={{ backgroundColor: category?.color }}
            >
              {category?.icon} {category?.name}
            </span>
            {event.status === 'resolved' && (
              <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-xs font-medium">
                Resolvido
              </span>
            )}
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Flag className="w-4 h-4" />
          </Button>
        </div>

        {/* Title and Description */}
        <h3 className="font-semibold text-lg mb-2 text-foreground line-clamp-2">
          {event.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-3 line-clamp-3">
          {event.description}
        </p>

        {/* Location */}
        <div className="flex items-center text-muted-foreground text-sm mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="truncate">{event.location.address}</span>
        </div>

        {/* Meta Info */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <User className="w-4 h-4 mr-1" />
              <span>{event.author}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              <span>{formatDate(event.date)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={`flex items-center space-x-1 ${isLiked ? 'text-red-500' : ''}`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              <span>{event.likes + (isLiked ? 1 : 0)}</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setShowComments(!showComments);
              }}
              className="flex items-center space-x-1"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{event.comments.length}</span>
            </Button>
          </div>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="mt-4 pt-4 border-t border-border" onClick={(e) => e.stopPropagation()}>
            {/* Existing Comments */}
            {event.comments.length > 0 && (
              <div className="space-y-3 mb-4">
                {event.comments.map((comment) => (
                  <div key={comment.id} className="bg-muted p-3 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">{comment.author}</span>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(comment.date)}
                      </span>
                    </div>
                    <p className="text-sm">{comment.text}</p>
                  </div>
                ))}
              </div>
            )}

            {/* New Comment Form */}
            <form onSubmit={handleComment} className="flex space-x-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Adicionar comentário..."
                className="flex-1 px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Button type="submit" size="sm" disabled={!newComment.trim()}>
                Enviar
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventCard;
