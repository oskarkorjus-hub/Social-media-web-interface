'use client';

import { useRef, useState } from 'react';

export default function UploadArea({ onUpload, disabled }) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onUpload(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files);
    }
  };

  return (
    <div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      style={{
        border: `2px dashed ${dragActive ? '#CA6641' : '#ccc'}`,
        borderRadius: '8px',
        padding: '40px',
        textAlign: 'center',
        cursor: 'pointer',
        background: dragActive ? '#fff5f0' : '#fafafa',
        transition: 'all 0.3s ease',
        opacity: disabled ? 0.6 : 1,
        pointerEvents: disabled ? 'none' : 'auto'
      }}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,video/*"
        onChange={handleChange}
        style={{ display: 'none' }}
      />
      
      <div style={{ fontSize: '48px', marginBottom: '10px' }}>
        📁
      </div>
      
      <p style={{ fontSize: '18px', color: '#333', margin: '10px 0' }}>
        Drag & drop photos or videos here
      </p>
      
      <p style={{ fontSize: '14px', color: '#999', margin: '10px 0 0 0' }}>
        or click to browse
      </p>
      
      <p style={{ fontSize: '12px', color: '#ccc', margin: '15px 0 0 0' }}>
        Supports: JPG, PNG, HEIC, MP4, MOV
      </p>
    </div>
  );
}
