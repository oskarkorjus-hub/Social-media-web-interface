'use client';

import { useState } from 'react';
import UploadArea from './components/UploadArea';
import PreviewCard from './components/PreviewCard';

export default function Home() {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [processing, setProcessing] = useState(false);

  const handleUpload = async (files) => {
    setProcessing(true);
    
    try {
      const formData = new FormData();
      Array.from(files).forEach(file => {
        formData.append('files', file);
      });

      const response = await fetch('/api/process', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      setUploadedFiles(result.processed || []);
    } catch (error) {
      alert('Error processing files: ' + error.message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5', padding: '20px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#CA6641', fontSize: '32px', margin: '0 0 10px 0' }}>
          🍽️ SINU Bistroo
        </h1>
        <p style={{ color: '#666', fontSize: '16px', margin: '0' }}>
          Social Media Content Factory
        </p>
      </div>

      {/* Main Container */}
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Upload Section */}
        <div style={{
          background: 'white',
          borderRadius: '8px',
          padding: '30px',
          marginBottom: '30px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ margin: '0 0 20px 0', color: '#333' }}>📸 Upload Photos or Videos</h2>
          <UploadArea onUpload={handleUpload} disabled={processing} />
          {processing && (
            <div style={{ textAlign: 'center', marginTop: '20px', color: '#CA6641' }}>
              ⏳ Processing... This may take a minute
            </div>
          )}
        </div>

        {/* Results Section */}
        {uploadedFiles.length > 0 && (
          <div>
            <h2 style={{ color: '#333', marginBottom: '20px' }}>✨ Processed Content</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '20px'
            }}>
              {uploadedFiles.map((file, idx) => (
                <PreviewCard key={idx} data={file} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
