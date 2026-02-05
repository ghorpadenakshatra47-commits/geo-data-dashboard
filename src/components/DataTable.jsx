import React, { useState, useMemo, memo, useRef, useLayoutEffect, useEffect } from 'react';
import { FixedSizeList as List, areEqual } from 'react-window';

const Row = memo(({ index, style, data }) => {
  const { items, selectedId, onSelect } = data;
  const project = items[index];
  const isSelected = project.id === selectedId;

  // Status Badge Logic
  const getStatusStyle = (status) => {
    switch (status) {
      case 'Active':
        return { bg: '#dcfce7', text: '#166534', border: '#bbf7d0' }; // Green 100/800/200
      case 'Pending':
        return { bg: '#fef3c7', text: '#92400e', border: '#fde68a' }; // Amber 100/800/200
      case 'Completed':
        return { bg: '#e0f2fe', text: '#075985', border: '#bae6fd' }; // Sky 100/800/200
      default:
        return { bg: '#f1f5f9', text: '#475569', border: '#e2e8f0' }; // Slate
    }
  };

  const statusStyle = getStatusStyle(project.status);

  return (
    <div
      style={{
        ...style,
        display: 'flex',
        alignItems: 'center',
        backgroundColor: isSelected ? '#eff6ff' : '#ffffff', // Blue 50 for selected
        borderBottom: '1px solid #f1f5f9',
        cursor: 'pointer',
        fontSize: '0.875rem',
        color: '#334155', // Slate 700
        transition: 'background-color 0.15s ease',
        fontWeight: isSelected ? 500 : 400
      }}
      onClick={() => onSelect(project.id)}
      onMouseEnter={(e) => {
        if (!isSelected) e.currentTarget.style.backgroundColor = '#f8fafc';
      }}
      onMouseLeave={(e) => {
        if (!isSelected) e.currentTarget.style.backgroundColor = '#ffffff';
      }}
    >
      <div style={{ flex: 2, padding: '0 16px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 600, color: '#1e293b' }}>
        {project.projectName}
      </div>
      <div style={{ flex: 1, padding: '0 16px', overflow: 'hidden', textOverflow: 'ellipsis', color: '#64748b' }}>{project.city}</div>
      <div style={{ flex: 1, padding: '0 16px', overflow: 'hidden', textOverflow: 'ellipsis', color: '#64748b' }}>{project.sector}</div>
      <div style={{ flex: 0.7, padding: '0 16px', color: '#94a3b8', fontSize: '0.8rem', fontFamily: 'monospace' }}>{project.latitude.toFixed(2)}</div>
      <div style={{ flex: 0.7, padding: '0 16px', color: '#94a3b8', fontSize: '0.8rem', fontFamily: 'monospace' }}>{project.longitude.toFixed(2)}</div>
      <div style={{ flex: 1, padding: '0 16px' }}>
        <span style={{
           display: 'inline-block',
           padding: '2px 10px',
           borderRadius: '9999px',
           fontSize: '0.75rem',
           fontWeight: '600',
           backgroundColor: statusStyle.bg,
           color: statusStyle.text,
           border: `1px solid ${statusStyle.border}`,
           lineHeight: 1.2
        }}>
          {project.status}
        </span>
      </div>
      <div style={{ flex: 1, padding: '0 16px', fontSize: '0.8rem', color: '#94a3b8' }}>{project.lastUpdated}</div>
    </div>
  );
}, areEqual);

const ListWrapper = ({ items, itemData, Row, listRef }) => {
    const [dimensions, setDimensions] = useState({ height: 500, width: 600 });
    const containerRef = useRef(null);
  
    useLayoutEffect(() => {
      if (!containerRef.current) return;
      const observer = new ResizeObserver(entries => {
        if (!Array.isArray(entries) || !entries.length) return;
        const entry = entries[0];
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height
        });
      });
      observer.observe(containerRef.current);
      return () => observer.disconnect();
    }, []);
  
    return (
      <div ref={containerRef} style={{ width: '100%', height: '100%' }}>
        <List
          ref={listRef}
          height={dimensions.height}
          itemCount={items.length}
          itemSize={56} // Increased row height slightly for breathability
          width={dimensions.width}
          itemData={itemData}
        >
          {Row}
        </List>
      </div>
    );
};

const DataTable = ({ projects, selectedProjectId, onSelectProject }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'projectName', direction: 'ascending' });
  const listRef = useRef();

  const sortedProjects = useMemo(() => {
    if (!projects || projects.length === 0) return [];
    if (!sortConfig.key) return projects;

    const sorted = [...projects].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
    return sorted;
  }, [projects, sortConfig]);

  const selectedIndex = useMemo(() => 
    sortedProjects.findIndex(p => p.id === selectedProjectId),
  [sortedProjects, selectedProjectId]);

  useEffect(() => {
    if (selectedIndex >= 0 && listRef.current) {
      listRef.current.scrollToItem(selectedIndex, "center");
    }
  }, [selectedIndex]);

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <span style={{ opacity: 0.2, fontSize: '0.7em', marginLeft: '4px' }}>▼</span>;
    return sortConfig.direction === 'ascending' 
      ? <span style={{ color: '#3b82f6', marginLeft: '4px' }}>▲</span> 
      : <span style={{ color: '#3b82f6', marginLeft: '4px' }}>▼</span>;
  };

  const itemData = useMemo(() => ({
    items: sortedProjects,
    selectedId: selectedProjectId,
    onSelect: onSelectProject
  }), [sortedProjects, selectedProjectId, onSelectProject]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '100%' }}>
      <div style={{ 
        display: 'flex', 
        fontWeight: '600', 
        padding: '12px 0', 
        borderBottom: '1px solid #e2e8f0', // Slate 200
        backgroundColor: '#f8fafc', // Slate 50
        color: '#475569', // Slate 600
        userSelect: 'none',
        fontSize: '0.8rem',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        flexShrink: 0
      }}>
        <div style={{ flex: 2, padding: '0 16px', cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={() => requestSort('projectName')}>
          Project{getSortIcon('projectName')}
        </div>
        <div style={{ flex: 1, padding: '0 16px', cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={() => requestSort('city')}>
          City{getSortIcon('city')}
        </div>
        <div style={{ flex: 1, padding: '0 16px', cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={() => requestSort('sector')}>
          Sector{getSortIcon('sector')}
        </div>
        <div style={{ flex: 0.7, padding: '0 16px', cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={() => requestSort('latitude')}>
          Lat{getSortIcon('latitude')}
        </div>
        <div style={{ flex: 0.7, padding: '0 16px', cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={() => requestSort('longitude')}>
          Lng{getSortIcon('longitude')}
        </div>
        <div style={{ flex: 1, padding: '0 16px', cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={() => requestSort('status')}>
          Status{getSortIcon('status')}
        </div>
        <div style={{ flex: 1, padding: '0 16px', cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={() => requestSort('lastUpdated')}>
          Updated{getSortIcon('lastUpdated')}
        </div>
      </div>
      
      <div style={{ flex: 1, width: '100%', minHeight: 0 }}>
        <ListWrapper 
          items={sortedProjects} 
          itemData={itemData} 
          Row={Row}
          listRef={listRef}
        />
      </div>
    </div>
  );
};

export default DataTable;