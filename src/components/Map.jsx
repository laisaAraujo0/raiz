import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { categories } from '../utils/mockData';

// Fix for default markers in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const Map = ({ events, onEventClick, selectedEvent }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map
    mapInstanceRef.current = L.map(mapRef.current).setView([-23.5505, -46.6333], 12);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(mapInstanceRef.current);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => {
      mapInstanceRef.current.removeLayer(marker);
    });
    markersRef.current = [];

    // Add new markers
    events.forEach(event => {
      const category = categories.find(cat => cat.id === event.category);
      
      // Create custom icon based on category
      const customIcon = L.divIcon({
        html: `
          <div style="
            background-color: ${category?.color || '#6B7280'};
            width: 30px;
            height: 30px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            border: 2px solid white;
            box-shadow: 0 2px 4px rgba(0,0,0,0.2);
          ">
            ${category?.icon || '📍'}
          </div>
        `,
        className: 'custom-marker',
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      });

      const marker = L.marker([event.location.lat, event.location.lng], {
        icon: customIcon
      }).addTo(mapInstanceRef.current);

      // Create popup content
      const popupContent = `
        <div style="min-width: 200px;">
          <h3 style="margin: 0 0 8px 0; font-weight: bold; font-size: 14px;">
            ${event.title}
          </h3>
          <p style="margin: 0 0 8px 0; font-size: 12px; color: #666;">
            ${event.description.substring(0, 100)}${event.description.length > 100 ? '...' : ''}
          </p>
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
            <span style="
              background-color: ${category?.color};
              color: white;
              padding: 2px 6px;
              border-radius: 12px;
              font-size: 10px;
              font-weight: bold;
            ">
              ${category?.icon} ${category?.name}
            </span>
            ${event.status === 'resolved' ? 
              '<span style="background-color: #10B981; color: white; padding: 2px 6px; border-radius: 12px; font-size: 10px;">Resolvido</span>' : 
              ''
            }
          </div>
          <p style="margin: 0; font-size: 11px; color: #888;">
            📍 ${event.location.address}
          </p>
        </div>
      `;

      marker.bindPopup(popupContent);

      // Add click event
      marker.on('click', () => {
        onEventClick && onEventClick(event);
      });

      markersRef.current.push(marker);
    });

    // Fit map to show all markers if there are any
    if (markersRef.current.length > 0) {
      const group = new L.featureGroup(markersRef.current);
      mapInstanceRef.current.fitBounds(group.getBounds().pad(0.1));
    }
  }, [events, onEventClick]);

  useEffect(() => {
    if (!mapInstanceRef.current || !selectedEvent) return;

    // Center map on selected event
    const event = events.find(e => e.id === selectedEvent.id);
    if (event) {
      mapInstanceRef.current.setView([event.location.lat, event.location.lng], 15);
      
      // Open popup for selected marker
      const marker = markersRef.current.find(m => 
        m.getLatLng().lat === event.location.lat && 
        m.getLatLng().lng === event.location.lng
      );
      if (marker) {
        marker.openPopup();
      }
    }
  }, [selectedEvent, events]);

  return (
    <div className="w-full h-full min-h-[400px] rounded-lg overflow-hidden border border-border">
      <div ref={mapRef} className="w-full h-full" />
    </div>
  );
};

export default Map;
