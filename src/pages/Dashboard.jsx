import React, { useState, useMemo, useEffect } from 'react';
import DataTable from '../components/DataTable';
import MapView from '../components/MapView';
import SearchBar from '../components/SearchBar';
import projectData from '../data/projects.json';

const Dashboard = () => {
  const [projects] = useState(projectData);
  const [searchText, setSearchText] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const filteredProjects = useMemo(() => {
    if (!searchText.trim()) return projects;

    const q = searchText.toLowerCase().trim();

    return projects.filter(p =>
      p.projectName.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.state.toLowerCase().includes(q) ||
      p.sector.toLowerCase().includes(q)
    );
  }, [projects, searchText]);

  useEffect(() => {
    if (searchText.trim() && filteredProjects.length > 0) {
      setSelectedProjectId(filteredProjects[0].id);
    }
  }, [filteredProjects, searchText]);

  const handleSelectProject = (id) => {
    setSelectedProjectId(id);
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100vh', 
      width: '100vw', 
      overflow: 'hidden',
      backgroundColor: '#f8fafc' // Slate 50
    }}>
      <header style={{ 
        backgroundColor: '#1e293b', // Slate 800
        color: '#f8fafc', 
        padding: '1rem 2rem', 
        flexShrink: 0,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        zIndex: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <h1 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.025em' }}>Geo Data Dashboard</h1>
        <div style={{ 
          fontSize: '0.875rem', 
          backgroundColor: 'rgba(255,255,255,0.1)', 
          padding: '4px 12px', 
          borderRadius: '9999px',
          fontWeight: 500
        }}>
          {filteredProjects.length} Projects
        </div>
      </header>

      <div style={{ display: 'flex', flex: 1, minHeight: 0, overflow: 'hidden', padding: '16px', gap: '16px' }}>
        {/* Left Panel: Table & Search - Card Style */}
        <div style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          backgroundColor: '#ffffff',
          borderRadius: '8px',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
          minWidth: '400px',
          maxWidth: '50%',
          zIndex: 10,
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ padding: '16px', borderBottom: '1px solid #e2e8f0', flexShrink: 0 }}>
            <SearchBar searchText={searchText} setSearchText={setSearchText} />
          </div>
          
          <div style={{ flex: 1, width: '100%', minHeight: 0, position: 'relative' }}>
            <DataTable 
              projects={filteredProjects} 
              selectedProjectId={selectedProjectId} 
              onSelectProject={handleSelectProject} 
            />
          </div>
        </div>

        {/* Right Panel: Map - Card Style */}
        <div style={{ 
          flex: 1, 
          position: 'relative', 
          minHeight: 0,
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          border: '1px solid #e2e8f0'
        }}>
          <MapView 
            projects={filteredProjects} 
            selectedProjectId={selectedProjectId} 
            onSelectProject={handleSelectProject} 
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
