import React from 'react';

const SearchBar = ({ searchText, setSearchText }) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Search projects by name, city, sector..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{
          width: '100%',
          padding: '10px 16px',
          borderRadius: '6px',
          border: '1px solid #cbd5e1', // Slate 300
          boxSizing: 'border-box',
          fontSize: '0.95rem',
          color: '#334155', // Slate 700
          backgroundColor: '#f8fafc', // Slate 50
          outline: 'none',
          transition: 'all 0.2s ease-in-out',
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.05)'
        }}
        onFocus={(e) => {
          e.target.style.borderColor = '#3b82f6'; // Blue 500
          e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.2)';
          e.target.style.backgroundColor = '#ffffff';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = '#cbd5e1';
          e.target.style.boxShadow = 'inset 0 1px 2px rgba(0,0,0,0.05)';
          e.target.style.backgroundColor = '#f8fafc';
        }}
      />
    </div>
  );
};

export default SearchBar;
