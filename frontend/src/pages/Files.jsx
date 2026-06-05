import { useState } from 'react';
import { Folder, FileAudio, FileImage, FileText, MoreVertical, Upload } from 'lucide-react';
import { AppShell } from '../components/AppShell';

const folders = [
  {
    title: 'Presskits & HD Photos',
    description: 'Band assets',
  },
  {
    title: 'Demos & Pre-productions',
    description: 'Audio tracks',
  },
  {
    title: 'Live & Backline Riders',
    description: 'Stage logistics',
  },
];

const recentFiles = [
  {
    icon: FileAudio,
    iconColor: '#2563eb',
    name: 'Youth_Collapse_Track_01_v2.wav',
    size: '45.2 MB',
    date: 'Today',
  },
  {
    icon: FileImage,
    iconColor: '#8b5cf6',
    name: 'Band_Promo_Landscape_2026.jpg',
    size: '8.4 MB',
    date: '2 days ago',
  },
  {
    icon: FileText,
    iconColor: '#f97316',
    name: 'Stuck_In_Yesterday_Technical_Rider.pdf',
    size: '1.2 MB',
    date: 'May 2026',
  },
];

export default function Files() {
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleToggleMenu = (fileName) => {
    setActiveMenuId((current) => (current === fileName ? null : fileName));
  };

  const handleDeleteClick = (fileName) => {
    setActiveMenuId(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <AppShell>
      <div style={{ marginBottom: 24 }}>
        <p style={{ margin: 0, color: '#0f172a', textTransform: 'uppercase', letterSpacing: 1.2, fontSize: 12 }}>
          Cloud Storage
        </p>
        <h1 style={{ margin: '12px 0 0', color: '#0f172a', fontSize: 32 }}>Files</h1>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: 16,
        }}
      >
        {folders.map((folder) => (
          <div
            key={folder.title}
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: 8,
              padding: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              cursor: 'pointer',
              transition: 'all 0.15s ease-in-out',
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.backgroundColor = '#f8fafc';
              event.currentTarget.style.borderColor = '#cbd5e1';
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.backgroundColor = '#ffffff';
              event.currentTarget.style.borderColor = '#e2e8f0';
            }}
          >
            <Folder size={24} color="#2563eb" />
            <div>
              <div style={{ color: '#0f172a', fontWeight: 700, fontSize: 15 }}>{folder.title}</div>
              <div style={{ color: '#64748b', fontSize: 13 }}>{folder.description}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 32 }}>
        <p style={{ margin: 0, color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700, fontSize: '0.85rem', letterSpacing: 1, marginBottom: 16 }}>
          RECENTLY ADDED FILES
        </p>
        <div style={{ borderRadius: 16, overflow: 'visible', backgroundColor: '#ffffff', border: '1px solid #e2e8f0' }}>
          {recentFiles.map((file, index) => {
            const Icon = file.icon;
            const isOpen = activeMenuId === file.name;
            return (
              <div
                key={file.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px 20px',
                  gap: 16,
                  borderBottom: index < recentFiles.length - 1 ? '1px solid #f1f5f9' : 'none',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease-in-out',
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.backgroundColor = '#f8fafc';
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      backgroundColor: '#f8fafc',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Icon size={22} color={file.iconColor} />
                  </div>
                  <div>
                    <div style={{ color: '#0f172a', fontWeight: 700, fontSize: 15 }}>{file.name}</div>
                    <div style={{ color: '#64748b', fontSize: 13, marginTop: 4 }}>
                      {file.size} · {file.date}
                    </div>
                  </div>
                </div>
                <div style={{ position: 'relative', display: 'inline-flex', overflow: 'visible' }}>
                  <button
                    type="button"
                    onClick={() => handleToggleMenu(file.name)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: 8,
                      borderRadius: 9999,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                    }}
                  >
                    <MoreVertical size={20} color="#94a3b8" />
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 'calc(100% + 8px)',
                        right: 0,
                        width: 180,
                        zIndex: 100,
                        background: '#ffffff',
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                        borderRadius: 8,
                        overflow: 'hidden',
                      }}
                    >
                      <button
                        type="button"
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '12px 14px',
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#0f172a',
                          transition: 'background-color 0.15s ease-in-out',
                        }}
                        onClick={() => setActiveMenuId(null)}
                        onMouseEnter={(event) => {
                          event.currentTarget.style.background = '#f8fafc';
                        }}
                        onMouseLeave={(event) => {
                          event.currentTarget.style.background = 'transparent';
                        }}
                      >
                        Download
                      </button>
                      <button
                        type="button"
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '12px 14px',
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#0f172a',
                          transition: 'background-color 0.15s ease-in-out',
                        }}
                        onClick={() => setActiveMenuId(null)}
                        onMouseEnter={(event) => {
                          event.currentTarget.style.background = '#f8fafc';
                        }}
                        onMouseLeave={(event) => {
                          event.currentTarget.style.background = 'transparent';
                        }}
                      >
                        View Info
                      </button>
                      <button
                        type="button"
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '12px 14px',
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#0f172a',
                          transition: 'background-color 0.15s ease-in-out',
                        }}
                        onClick={() => setActiveMenuId(null)}
                        onMouseEnter={(event) => {
                          event.currentTarget.style.background = '#f8fafc';
                        }}
                        onMouseLeave={(event) => {
                          event.currentTarget.style.background = 'transparent';
                        }}
                      >
                        Copy
                      </button>
                      <button
                        type="button"
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '12px 14px',
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#0f172a',
                          transition: 'background-color 0.15s ease-in-out',
                        }}
                        onClick={() => setActiveMenuId(null)}
                        onMouseEnter={(event) => {
                          event.currentTarget.style.background = '#f8fafc';
                        }}
                        onMouseLeave={(event) => {
                          event.currentTarget.style.background = 'transparent';
                        }}
                      >
                        Move
                      </button>
                      <button
                        type="button"
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '12px 14px',
                          background: '#ef4444',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#ffffff',
                          fontWeight: 700,
                          transition: 'background-color 0.15s ease-in-out',
                        }}
                        onClick={() => handleDeleteClick(file.name)}
                        onMouseEnter={(event) => {
                          event.currentTarget.style.background = '#dc2626';
                        }}
                        onMouseLeave={(event) => {
                          event.currentTarget.style.background = '#ef4444';
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {isModalOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 60,
          }}
        >
          <div
            style={{
              position: 'relative',
              width: 'min(100%, 400px)',
              background: '#ffffff',
              padding: 32,
              borderRadius: 12,
              boxShadow: '0 20px 40px rgba(15, 23, 42, 0.15)',
            }}
          >
            <h2 style={{ margin: 0, color: '#0f172a', fontSize: 22, fontWeight: 700 }}>Confirm Deletion</h2>
            <p style={{ margin: '16px 0 24px', color: '#64748b', lineHeight: 1.6 }}>
              Are you sure you want to permanently delete this file? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
              <button
                type="button"
                onClick={handleCloseModal}
                style={{
                  background: 'transparent',
                  border: '1px solid #cbd5e1',
                  color: '#0f172a',
                  padding: '10px 18px',
                  borderRadius: 8,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCloseModal}
                style={{
                  background: '#ef4444',
                  border: 'none',
                  color: '#ffffff',
                  padding: '10px 18px',
                  borderRadius: 8,
                  cursor: 'pointer',
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        style={{
          position: 'fixed',
          bottom: 32,
          right: 32,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          backgroundColor: '#2563eb',
          color: '#ffffff',
          borderRadius: 9999,
          padding: '12px 24px',
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.3)',
          transition: 'all 0.2s ease-in-out',
        }}
        onMouseEnter={(event) => {
          event.currentTarget.style.transform = 'translateY(-2px)';
          event.currentTarget.style.boxShadow = '0 14px 20px -4px rgba(37, 99, 235, 0.35)';
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.transform = 'translateY(0)';
          event.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(37, 99, 235, 0.3)';
        }}
      >
        <Upload size={18} />
        Upload
      </button>
    </AppShell>
  );
}
