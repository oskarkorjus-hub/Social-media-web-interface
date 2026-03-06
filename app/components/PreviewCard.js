'use client';

export default function PreviewCard({ data }) {
  return (
    <div style={{
      background: 'white',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      transition: 'transform 0.2s'
    }}>
      {/* Thumbnail */}
      {data.thumbnail && (
        <div style={{
          width: '100%',
          height: '200px',
          background: '#f0f0f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
        }}>
          <img 
            src={data.thumbnail} 
            alt="Preview"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      )}

      {/* Content */}
      <div style={{ padding: '15px' }}>
        {/* File Info */}
        <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#999' }}>
          {data.type === 'video' ? '🎬' : '📸'} {data.filename}
        </p>

        {/* Caption */}
        {data.caption && (
          <div style={{ marginBottom: '15px' }}>
            <p style={{ margin: '0 0 5px 0', fontSize: '12px', color: '#666', fontWeight: 'bold' }}>
              Caption:
            </p>
            <p style={{ 
              margin: '0',
              fontSize: '13px',
              color: '#333',
              lineHeight: '1.4',
              fontStyle: 'italic'
            }}>
              "{data.caption}"
            </p>
          </div>
        )}

        {/* Hashtags */}
        {data.hashtags && data.hashtags.length > 0 && (
          <div style={{ marginBottom: '15px' }}>
            <p style={{ margin: '0 0 5px 0', fontSize: '12px', color: '#999' }}>
              #️⃣ {data.hashtags.join(' ')}
            </p>
          </div>
        )}

        {/* Best Time to Post */}
        {data.bestTime && (
          <div style={{
            background: '#fff5f0',
            border: '1px solid #CA6641',
            borderRadius: '4px',
            padding: '10px',
            fontSize: '12px',
            color: '#CA6641'
          }}>
            🕐 Best time: <strong>{data.bestTime}</strong>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
          <button style={{
            flex: 1,
            padding: '8px 12px',
            background: '#CA6641',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            Preview
          </button>
          <button style={{
            flex: 1,
            padding: '8px 12px',
            background: '#f0f0f0',
            color: '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px'
          }}>
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}
