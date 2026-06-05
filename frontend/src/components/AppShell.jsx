import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Bell,
  ChevronsLeft,
  ChevronsRight,
  FolderOpen,
  LayoutDashboard,
  Map,
  Settings,
  User,
} from 'lucide-react';

const sidebarItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Files', icon: FolderOpen, path: '/files' },
  { label: 'Map', icon: Map, path: '/map' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

export function AppShell({ children }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const sidebarWidth = isExpanded ? 220 : 50;

  const notifications = [
    {
      title: 'New Mix Available',
      description: 'Pierre uploaded Youth_Collapse_Track_01_v2.wav to the cloud repository',
      time: '10m ago',
      unread: true,
    },
    {
      title: 'Gig Update',
      description: 'The technical rider for the upcoming Paris concert has been updated',
      time: '2h ago',
      unread: true,
    },
    {
      title: 'System Sync',
      description: 'MusicBrainz artist metadata successfully refreshed',
      time: 'Yesterday',
      unread: false,
    },
    {
      title: 'Storage Alert',
      description: 'Google Drive connection state verified as stable',
      time: '2 days ago',
      unread: false,
    },
    {
      title: 'Welcome to Roadie',
      description: 'Your band workspace is fully initialized and operational',
      time: 'May 2026',
      unread: false,
    },
  ];

  const hasUnread = notifications.some((notification) => notification.unread);

  return (
    <div style={{ display: 'flex', width: '100%', minWidth: 0, height: '100svh', overflow: 'hidden', boxSizing: 'border-box', fontFamily: 'system-ui, sans-serif' }}>
      <aside
        style={{
          width: sidebarWidth,
          minWidth: sidebarWidth,
          backgroundColor: '#0f172a',
          color: '#1b1b1b',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transition: 'width 0.5s ease',
          padding: '24px 12px',
        }}
      >
        <div>
          <div style={{ marginBottom: 32, paddingLeft: isExpanded ? 12 : 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontSize: 18, fontWeight: 700 }}>R</span>
            </div>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: isExpanded ? 'stretch' : 'center' }}>
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.label}
                  to={item.path}
                  end
                  style={({ isActive }) => ({
                    width: isExpanded ? '100%' : 48,
                    height: 48,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: isExpanded ? 'flex-start' : 'center',
                    border: 'none',
                    backgroundColor: isActive ? '#ffffff' : 'transparent',
                    color: isActive ? '#0f172a' : '#e2e8f0',
                    padding: '0 12px',
                    borderRadius: 14,
                    cursor: 'pointer',
                    transition: 'background-color 0.2s ease-in-out',
                    textDecoration: 'none',
                    boxSizing: 'border-box',
                    flexShrink: 0,
                  })}
                  onMouseEnter={(event) => {
                    if (!event.currentTarget.classList.contains('active')) {
                      event.currentTarget.style.backgroundColor = 'rgba(148, 163, 184, 0.12)';
                    }
                  }}
                  onMouseLeave={(event) => {
                    if (!event.currentTarget.classList.contains('active')) {
                      event.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  {({ isActive }) => (
                    <>
                      <div
                        style={{
                          width: 24,
                          height: 24,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={20} color={isActive ? '#0f172a' : '#94a3b8'} />
                      </div>
                      <span
                        style={{
                          display: 'inline-block',
                          whiteSpace: 'nowrap',
                          opacity: isExpanded ? 1 : 0,
                          width: isExpanded ? 'auto' : 0,
                          overflow: 'hidden',
                          transition: 'width 0.2s ease, opacity 0.2s ease',
                          fontSize: 15,
                          lineHeight: '1.2',
                          minWidth: 0,
                        }}
                      >
                        {item.label}
                      </span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          aria-label={isExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
          onClick={() => setIsExpanded((current) => !current)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: isExpanded ? 'space-between' : 'center',
            gap: 12,
            border: 'none',
            backgroundColor: 'rgba(148, 163, 184, 0.08)',
            color: '#e2e8f0',
            padding: '14px 12px',
            borderRadius: 12,
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
          }}
        >
          {isExpanded && <span style={{ fontSize: 15 }}>Collapse</span>}
          {isExpanded ? <ChevronsLeft size={20} /> : <ChevronsRight size={20} />}
        </button>
      </aside>

      <main
        style={{
          flex: '1 1 0',
          minWidth: 0,
          backgroundColor: '#f8fafc',
          height: '100%',
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          transition: 'margin-left 0.2s ease',
        }}
      >
        <header
          style={{
            position: 'relative',
            width: '100%',
            boxSizing: 'border-box',
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
          }}
        >
          <div style={{ flexShrink: 0 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, color: '#475569', flexShrink: 0, boxSizing: 'border-box' }}>
            <div style={{ position: 'relative', display: 'inline-flex' }}>
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => setIsNotifOpen((current) => !current)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  color: '#475569',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 8,
                  borderRadius: 12,
                }}
              >
                <Bell size={20} />
              </button>
              {hasUnread && (
                <span
                  style={{
                    position: 'absolute',
                    top: 6,
                    right: 6,
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: '#ef4444',
                    boxShadow: '0 0 0 2px rgba(255,255,255,0.75)',
                  }}
                />
              )}
            </div>
            <Link
              to="/me"
              aria-label="Profile"
              style={{
                display: 'inline-flex',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                color: '#475569',
                textDecoration: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                width: 36,
                height: 36,
                borderRadius: 12,
              }}
            >
              <User size={20} />
            </Link>
          </div>

          {isNotifOpen && (
            <div
              role="dialog"
              aria-label="Notifications panel"
              style={{
                position: 'absolute',
                top: 60,
                right: 24,
                width: 360,
                maxHeight: 400,
                backgroundColor: '#ffffff',
                borderRadius: 12,
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                zIndex: 250,
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '16px 20px',
                  borderBottom: '1px solid #e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#0f172a' }}>Notifications</p>
                  <p style={{ margin: '4px 0 0', fontSize: 13, color: '#64748b' }}>Latest alerts and updates</p>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  overflowY: 'auto',
                  padding: '12px 16px',
                  gap: 12,
                  minHeight: 0,
                }}
              >
                {notifications.map((notification) => (
                  <div
                    key={notification.title}
                    style={{
                      padding: 14,
                      borderRadius: 14,
                      backgroundColor: notification.unread ? '#f0f9ff' : '#ffffff',
                      border: notification.unread ? '1px solid #dbeafe' : '1px solid transparent',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {notification.unread && (
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: '#2563eb',
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#0f172a' }}>{notification.title}</p>
                    </div>
                    <p style={{ margin: 0, fontSize: 13, color: notification.unread ? '#334155' : '#64748b', lineHeight: 1.5 }}>
                      {notification.description}
                    </p>
                    <p style={{ margin: 0, fontSize: 12, color: '#94a3b8' }}>{notification.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </header>

        <section
          style={{
            paddingTop: 32,
            paddingBottom: 32,
            paddingLeft: 32,
            paddingRight: 0,
            width: '100%',
            flex: '1 1 0',
            minHeight: 0,
            overflowY: 'auto',
            overflowX: 'hidden',
          }}
        >
          <div style={{ maxWidth: 1120, margin: '0 auto', paddingRight: 24 }}>{children}</div>
        </section>
      </main>
    </div>
  );
}
