import React, { useEffect, useMemo, memo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// Setup Icons
const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;

const SelectedIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

// Component to fly to the selected project
const MapController = ({ selectedProject }) => {
  const map = useMap();
  useEffect(() => {
    if (selectedProject) {
      map.flyTo([selectedProject.latitude, selectedProject.longitude], 16, {
        animate: true,
        duration: 1.2
      });
    }
  }, [selectedProject, map]);
  return null;
};

// Memoized Marker to prevent re-rendering identical markers
const ProjectMarker = memo(({ project, isSelected, onClick }) => {
  return (
    <Marker
      position={[project.latitude, project.longitude]}
      icon={isSelected ? SelectedIcon : DefaultIcon}
      eventHandlers={{
        click: () => onClick(project.id),
      }}
      zIndexOffset={isSelected ? 1000 : 0}
    >
      <Popup>
        <div style={{ textAlign: 'center', minWidth: '180px', fontFamily: 'Inter, sans-serif' }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#1e293b', fontWeight: 600 }}>{project.projectName}</h4>
          <div style={{ fontSize: '0.85em', color: '#475569', marginBottom: '4px' }}>
             <strong>{project.city}, {project.state}</strong>
          </div>
          <div style={{ fontSize: '0.85em', color: '#64748b', marginBottom: '4px' }}>
            Sector: {project.sector}
          </div>
          <div style={{ fontSize: '0.85em', color: '#64748b', marginBottom: '6px' }}>
            Status: <strong style={{ 
              color: project.status === 'Active' ? '#166534' : project.status === 'Pending' ? '#92400e' : '#075985' 
            }}>{project.status}</strong>
          </div>
          <div style={{ fontSize: '0.75em', color: '#94a3b8' }}>
            Updated: {project.lastUpdated}
          </div>
        </div>
      </Popup>
    </Marker>
  );
}, (prev, next) => {
  return (
    prev.project.id === next.project.id &&
    prev.isSelected === next.isSelected &&
    prev.project.latitude === next.project.latitude &&
    prev.project.longitude === next.project.longitude
  );
});

const MapView = ({ projects, selectedProjectId, onSelectProject }) => {
  
  const selectedProject = useMemo(() => 
    projects.find(p => p.id === selectedProjectId), 
  [projects, selectedProjectId]);

  const defaultCenter = [22.5937, 78.9629];

  return (
    <MapContainer 
      center={defaultCenter} 
      zoom={5} 
      style={{ height: '100%', width: '100%', background: '#f1f5f9', borderRadius: 'inherit' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      <MapController selectedProject={selectedProject} />

      <MarkerClusterGroup chunkedLoading maxClusterRadius={60}>
        {projects.map((project) => (
          <ProjectMarker
            key={project.id}
            project={project}
            isSelected={project.id === selectedProjectId}
            onClick={onSelectProject}
          />
        ))}
      </MarkerClusterGroup>
    </MapContainer>
  );
};

export default MapView;
