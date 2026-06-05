import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Users, FolderHeart, Plug, Cloud, Sliders, UserPlus, Eye, Pencil, Trash2, X } from 'lucide-react';

const tabItems = [
  { label: 'Band & Projects', key: 'profile', icon: FolderHeart },
  { label: 'Users', key: 'users', icon: Users },
  { label: 'Integrations', key: 'integrations', icon: Plug },
  { label: 'Storage', key: 'storage', icon: Cloud },
  { label: 'Preferences', key: 'preferences', icon: Sliders },
];

const bandMembers = [
  { name: 'Thomas', role: 'Drums' },
  { name: 'Elena', role: 'Vocals' },
  { name: 'Isaac', role: 'Guitar' },
  { name: 'Nina', role: 'Bass' },
  { name: 'Marc', role: 'Keys' },
];

const users = [
  {
    id: 'u1',
    firstName: 'Thomas',
    lastName: 'Dupont',
    email: 'thomas.dupont@example.com',
    project: 'Stuck In Yesterday',
    role: 'Admin',
    address: '14 Rue des Fleurs, Lille',
    phone: '+33 6 12 34 56 78',
  },
  {
    id: 'u2',
    firstName: 'Elena',
    lastName: 'Martinez',
    email: 'elena.martinez@example.com',
    project: 'Youth Collapse',
    role: 'Editor',
    address: '22 Avenue Victor Hugo, Paris',
    phone: '+33 6 98 76 54 32',
  },
  {
    id: 'u3',
    firstName: 'Isaac',
    lastName: 'Nguyen',
    email: 'isaac.nguyen@example.com',
    project: 'Stuck In Yesterday',
    role: 'Viewer',
    address: '9 Boulevard Saint-Michel, Rennes',
    phone: '+33 7 45 67 89 01',
  },
];

const ToggleSwitch = ({ id, label, checked, onChange }) => (
  <label
    htmlFor={id}
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      padding: '14px 16px',
      borderRadius: 14,
      backgroundColor: '#ffffff',
      border: '1px solid #cbd5e1',
      cursor: 'pointer',
    }}
  >
    <span style={{ color: '#0f172a', fontWeight: 600 }}>{label}</span>
    <span
      style={{
        position: 'relative',
        width: 52,
        height: 32,
        borderRadius: 9999,
        backgroundColor: checked ? '#0ea5e9' : '#e2e8f0',
        transition: 'background-color 0.2s ease',
        flexShrink: 0,
      }}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0,
          margin: 0,
          cursor: 'pointer',
          width: '100%',
          height: '100%',
        }}
      />
      <span
        style={{
          position: 'absolute',
          top: 3,
          left: checked ? 28 : 3,
          width: 26,
          height: 26,
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          boxShadow: '0 1px 4px rgba(15, 23, 42, 0.18)',
          transition: 'left 0.2s ease',
        }}
      />
    </span>
  </label>
);

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [project, setProject] = useState('stuck');
  const [spotifySecret, setSpotifySecret] = useState('sp_sec_8f3a19c8b7d2f1a3c89f24e5b');
  const [musicBrainzId, setMusicBrainzId] = useState('mbid-7b1a94f8-32c0-4b11-b1e2-9d83aef7c401');
  const [deezerKey, setDeezerKey] = useState('dz_key_92bd84fa10c9e782');
  const [theme, setTheme] = useState('system');
  const [notificationSettings, setNotificationSettings] = useState({
    syncFail: true,
    rehearsalReminder: false,
    weeklyDigest: true,
  });
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [activeUserProfile, setActiveUserProfile] = useState(null);
  const isAllSelected = selectedUsers.length === users.length;

  const toggleUserSelection = (userId) => {
    setSelectedUsers((current) =>
      current.includes(userId) ? current.filter((id) => id !== userId) : [...current, userId]
    );
  };

  const toggleAllUsers = () => {
    setSelectedUsers((current) => (current.length === users.length ? [] : users.map((user) => user.id)));
  };

  return (
    <AppShell>
      <div style={{ marginBottom: 24 }}>
        <p style={{ margin: 0, color: '#0f172a', textTransform: 'uppercase', letterSpacing: 1.2, fontSize: 12 }}>
          Global settings
        </p>
        <h1 style={{ margin: '12px 0 0', color: '#0f172a', fontSize: 32 }}>Settings</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: 24, alignItems: 'start' }}>
        <aside
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 18,
            padding: '20px 16px',
            boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)',
            position: 'sticky',
            top: 32,
            alignSelf: 'start',
            height: 'fit-content',
          }}
        >
          <div style={{ display: 'grid', gap: 12 }}>
            {tabItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    width: '100%',
                    padding: '14px 16px',
                    border: 'none',
                    borderRadius: 14,
                    backgroundColor: isActive ? '#eff6ff' : 'transparent',
                    borderLeft: isActive ? '4px solid #0ea5e9' : '4px solid transparent',
                    color: isActive ? '#0f172a' : '#475569',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'background-color 0.2s ease, border-color 0.2s ease',
                  }}
                >
                  <Icon size={18} />
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{item.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 160px)' }}>
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: 24,
              backgroundColor: '#ffffff',
              borderRadius: 18,
              boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)',
              minHeight: 0,
            }}
          >
            {activeTab === 'profile' && (
              <section style={{ display: 'grid', gap: 28 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 20, color: '#0f172a' }}>Band & Projects</h2>
                  <p style={{ margin: '10px 0 0', color: '#64748b', fontSize: 14 }}>
                    Manage your active band context and roster details.
                  </p>
                </div>

                <div style={{ display: 'grid', gap: 20 }}>
                  <div style={{ display: 'grid', gap: 10 }}>
                    <label style={{ fontWeight: 700, color: '#0f172a' }} htmlFor="project-select">
                      Active Project
                    </label>
                    <select
                      id="project-select"
                      value={project}
                      onChange={(event) => setProject(event.target.value)}
                      style={{
                        width: '100%',
                        borderRadius: 12,
                        border: '1px solid #cbd5e1',
                        padding: '12px 14px',
                        fontSize: 15,
                        color: '#0f172a',
                        backgroundColor: '#f8fafc',
                      }}
                    >
                      <option value="stuck">Stuck In Yesterday</option>
                      <option value="youth">Youth Collapse</option>
                    </select>
                  </div>

                  <div style={{ display: 'grid', gap: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <p style={{ margin: 0, fontWeight: 700, color: '#0f172a' }}>Member Roster</p>
                        <p style={{ margin: '6px 0 0', color: '#64748b', fontSize: 14 }}>
                          Current band lineup for the selected project.
                        </p>
                      </div>
                      <button
                        type="button"
                        style={{
                          border: '1px solid #cbd5e1',
                          backgroundColor: '#ffffff',
                          color: '#0f172a',
                          borderRadius: 9999,
                          padding: '10px 16px',
                          cursor: 'pointer',
                          fontWeight: 700,
                        }}
                      >
                        Manage Members
                      </button>
                    </div>

                    <div style={{ display: 'grid', gap: 10 }}>
                      {bandMembers.map((member) => (
                        <div
                          key={member.name}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 16,
                            padding: '14px 16px',
                            borderRadius: 14,
                            backgroundColor: '#f8fafc',
                            border: '1px solid #e2e8f0',
                          }}
                        >
                          <div>
                            <p style={{ margin: 0, fontWeight: 700, color: '#0f172a' }}>{member.name}</p>
                            <p style={{ margin: '6px 0 0', color: '#64748b', fontSize: 14 }}>{member.role}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeTab === 'integrations' && (
              <section style={{ display: 'grid', gap: 28 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 20, color: '#0f172a' }}>API & Integrations</h2>
                  <p style={{ margin: '10px 0 0', color: '#64748b', fontSize: 14 }}>
                    Configure your external service credentials and sync status.
                  </p>
                </div>

                <div style={{ display: 'grid', gap: 20, boxSizing: 'border-box' }}>
                  {[
                    { id: 'musicbrainz', label: 'MusicBrainz Artist ID', value: musicBrainzId, helper: 'Used for metadata syncing', type: 'text', setter: setMusicBrainzId },
                    { id: 'spotify', label: 'Spotify Client Secret', value: spotifySecret, helper: '', type: 'password', setter: setSpotifySecret },
                    { id: 'deezer', label: 'Deezer API Key', value: deezerKey, helper: '', type: 'text', setter: setDeezerKey },
                  ].map((input) => (
                    <div
                      key={input.id}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 10,
                        padding: '18px 20px',
                        borderRadius: 16,
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        boxSizing: 'border-box',
                        maxWidth: '100%',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                        <label htmlFor={input.id} style={{ fontWeight: 700, color: '#0f172a' }}>
                          {input.label}
                        </label>
                        <span
                          style={{
                            backgroundColor: '#dcfce7',
                            color: '#166534',
                            borderRadius: 9999,
                            padding: '6px 12px',
                            fontSize: 12,
                            fontWeight: 700,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Connected
                        </span>
                      </div>
                      <input
                        id={input.id}
                        type={input.type}
                        value={input.value}
                        onChange={(event) => input.setter(event.target.value)}
                        style={{
                          width: '100%',
                          borderRadius: 12,
                          border: '1px solid #cbd5e1',
                          padding: '12px 14px',
                          fontSize: 15,
                          color: '#0f172a',
                          backgroundColor: '#ffffff',
                          boxSizing: 'border-box',
                        }}
                      />
                      {input.helper && (
                        <p style={{ margin: 0, color: '#64748b', fontSize: 13 }}>{input.helper}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeTab === 'users' && (
              <section style={{ display: 'grid', gap: 28 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <div>
                    <h2 style={{ margin: 0, fontSize: 20, color: '#0f172a' }}>User Management</h2>
                    <p style={{ margin: '10px 0 0', color: '#64748b', fontSize: 14 }}>
                      Manage team access and project permissions in one place.
                    </p>
                  </div>
                  <button
                    type="button"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 10,
                      borderRadius: 12,
                      border: 'none',
                      padding: '12px 18px',
                      backgroundColor: '#0ea5e9',
                      color: '#ffffff',
                      cursor: 'pointer',
                      fontWeight: 700,
                    }}
                  >
                    <UserPlus size={16} />
                    Add User
                  </button>
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <div style={{ minWidth: 780, display: 'grid', gap: 8 }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '48px 2.5fr 1.3fr 1fr 1fr',
                        alignItems: 'center',
                        gap: 16,
                        padding: '14px 18px',
                        borderBottom: '1px solid #e2e8f0',
                        color: '#475569',
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={isAllSelected}
                        onChange={toggleAllUsers}
                        style={{ width: 18, height: 18, accentColor: '#0ea5e9' }}
                      />
                      <span>Name / Email</span>
                      <span>Project</span>
                      <span>Role</span>
                      <span style={{ textAlign: 'right' }}>Actions</span>
                    </div>

                    {users.map((user) => {
                      const isSelected = selectedUsers.includes(user.id);
                      return (
                        <div
                          key={user.id}
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '48px 2.5fr 1.3fr 1fr 1fr',
                            alignItems: 'center',
                            gap: 16,
                            padding: '18px 18px',
                            borderRadius: 16,
                            backgroundColor: '#f8fafc',
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleUserSelection(user.id)}
                            style={{ width: 18, height: 18, accentColor: '#0ea5e9' }}
                          />
                          <div>
                            <p style={{ margin: 0, fontWeight: 700, color: '#0f172a' }}>
                              {user.firstName} {user.lastName}
                            </p>
                            <p style={{ margin: '6px 0 0', color: '#64748b', fontSize: 14 }}>{user.email}</p>
                          </div>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: '#e2e8f0',
                              color: '#475569',
                              borderRadius: 9999,
                              padding: '8px 12px',
                              fontSize: 13,
                              fontWeight: 700,
                            }}
                          >
                            {user.project}
                          </span>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: '#eff6ff',
                              color: '#0f172a',
                              borderRadius: 9999,
                              padding: '8px 12px',
                              fontSize: 13,
                              fontWeight: 700,
                            }}
                          >
                            {user.role}
                          </span>
                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                            <button
                              type="button"
                              onClick={() => setActiveUserProfile(user)}
                              style={{
                                border: 'none',
                                background: 'transparent',
                                color: '#0ea5e9',
                                cursor: 'pointer',
                                padding: 6,
                                borderRadius: 8,
                              }}
                            >
                              <Eye size={18} />
                            </button>
                            <button
                              type="button"
                              style={{
                                border: 'none',
                                background: 'transparent',
                                color: '#64748b',
                                cursor: 'pointer',
                                padding: 6,
                                borderRadius: 8,
                              }}
                              onMouseEnter={(event) => (event.currentTarget.style.color = '#0ea5e9')}
                              onMouseLeave={(event) => (event.currentTarget.style.color = '#64748b')}
                            >
                              <Pencil size={18} />
                            </button>
                            <button
                              type="button"
                              style={{
                                border: 'none',
                                background: 'transparent',
                                color: '#ef4444',
                                cursor: 'pointer',
                                padding: 6,
                                borderRadius: 8,
                              }}
                              onMouseEnter={(event) => (event.currentTarget.style.color = '#dc2626')}
                              onMouseLeave={(event) => (event.currentTarget.style.color = '#ef4444')}
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {activeTab === 'storage' && (
              <section style={{ display: 'grid', gap: 28 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 20, color: '#0f172a' }}>Cloud & Storage</h2>
                  <p style={{ margin: '10px 0 0', color: '#64748b', fontSize: 14 }}>
                    Review individual storage providers and connection status.
                  </p>
                </div>

                <div style={{ display: 'grid', gap: 16 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 16,
                      padding: '20px',
                      borderRadius: 16,
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      boxSizing: 'border-box',
                    }}
                  >
                    <div>
                      <p style={{ margin: 0, fontWeight: 700, color: '#0f172a' }}>Google Drive</p>
                      <p style={{ margin: '6px 0 0', color: '#64748b', fontSize: 14 }}>
                        Status: Connected | Used: 24.5 GB / 50 GB (49% remaining)
                      </p>
                    </div>
                    <span
                      style={{
                        backgroundColor: '#dcfce7',
                        color: '#166534',
                        borderRadius: 9999,
                        padding: '6px 12px',
                        fontSize: 12,
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Connected
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 16,
                      padding: '20px',
                      borderRadius: 16,
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      boxSizing: 'border-box',
                    }}
                  >
                    <div>
                      <p style={{ margin: 0, fontWeight: 700, color: '#0f172a' }}>AWS S3</p>
                      <p style={{ margin: '6px 0 0', color: '#64748b', fontSize: 14 }}>
                        Status: Not Connected
                      </p>
                    </div>
                    <button
                      type="button"
                      style={{
                        borderRadius: 12,
                        border: '1px solid #cbd5e1',
                        backgroundColor: '#f8fafc',
                        color: '#0f172a',
                        padding: '10px 16px',
                        cursor: 'pointer',
                        fontWeight: 700,
                      }}
                    >
                      Configure
                    </button>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 16,
                      padding: '20px',
                      borderRadius: 16,
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      boxSizing: 'border-box',
                    }}
                  >
                    <div>
                      <p style={{ margin: 0, fontWeight: 700, color: '#0f172a' }}>Local Server Storage</p>
                      <p style={{ margin: '6px 0 0', color: '#64748b', fontSize: 14 }}>
                        Status: Connected | Used: 124 GB / 500 GB
                      </p>
                    </div>
                    <span
                      style={{
                        backgroundColor: '#dcfce7',
                        color: '#166534',
                        borderRadius: 9999,
                        padding: '6px 12px',
                        fontSize: 12,
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Connected
                    </span>
                  </div>
                </div>
              </section>
            )}

            {activeTab === 'preferences' && (
              <section style={{ display: 'grid', gap: 28 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 20, color: '#0f172a' }}>App Preferences</h2>
                  <p style={{ margin: '10px 0 0', color: '#64748b', fontSize: 14 }}>
                    Configure appearance and notification preferences for your workspace.
                  </p>
                </div>

                <div style={{ display: 'grid', gap: 24 }}>
                  <div style={{ display: 'grid', gap: 16, padding: '20px', borderRadius: 16, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                      <div>
                        <p style={{ margin: 0, fontWeight: 700, color: '#0f172a' }}>Appearance</p>
                        <p style={{ margin: '6px 0 0', color: '#64748b', fontSize: 14 }}>Choose your preferred UI theme.</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      {['light', 'dark', 'system'].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setTheme(option)}
                          style={{
                            flex: 1,
                            minWidth: 110,
                            borderRadius: 12,
                            border: `1px solid ${theme === option ? '#0ea5e9' : '#cbd5e1'}`,
                            backgroundColor: theme === option ? '#eff6ff' : '#ffffff',
                            color: '#0f172a',
                            padding: '12px 16px',
                            cursor: 'pointer',
                            fontWeight: 700,
                          }}
                        >
                          {option === 'light' ? 'Light' : option === 'dark' ? 'Dark' : 'System'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gap: 16, padding: '20px', borderRadius: 16, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                    <p style={{ margin: 0, fontWeight: 700, color: '#0f172a' }}>Notifications</p>
                    <ToggleSwitch
                      id="syncFail"
                      label="Notify me when a sync fails"
                      checked={notificationSettings.syncFail}
                      onChange={() =>
                        setNotificationSettings((current) => ({
                          ...current,
                          syncFail: !current.syncFail,
                        }))
                      }
                    />
                    <ToggleSwitch
                      id="rehearsalReminder"
                      label="Send rehearsal reminders (24h before)"
                      checked={notificationSettings.rehearsalReminder}
                      onChange={() =>
                        setNotificationSettings((current) => ({
                          ...current,
                          rehearsalReminder: !current.rehearsalReminder,
                        }))
                      }
                    />
                    <ToggleSwitch
                      id="weeklyDigest"
                      label="Weekly analytics digest"
                      checked={notificationSettings.weeklyDigest}
                      onChange={() =>
                        setNotificationSettings((current) => ({
                          ...current,
                          weeklyDigest: !current.weeklyDigest,
                        }))
                      }
                    />
                  </div>
                </div>
              </section>
            )}

            {activeUserProfile && (
              <div
                style={{
                  position: 'fixed',
                  inset: 0,
                  backgroundColor: 'rgba(15, 23, 42, 0.6)',
                  backdropFilter: 'blur(4px)',
                  zIndex: 200,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 24,
                }}
              >
                <div style={{ width: '100%', maxWidth: 450, backgroundColor: '#ffffff', borderRadius: 12, padding: 28, position: 'relative' }}>
                  <button
                    type="button"
                    onClick={() => setActiveUserProfile(null)}
                    style={{
                      position: 'absolute',
                      top: 18,
                      right: 18,
                      border: 'none',
                      background: 'transparent',
                      color: '#64748b',
                      cursor: 'pointer',
                      padding: 8,
                    }}
                  >
                    <X size={18} />
                  </button>
                  <div style={{ display: 'grid', gap: 18, textAlign: 'center' }}>
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        margin: '0 auto',
                        borderRadius: '50%',
                        backgroundColor: '#f1f5f9',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: 24,
                        fontWeight: 700,
                        color: '#0f172a',
                      }}
                    >
                      {`${activeUserProfile.firstName[0]}${activeUserProfile.lastName[0]}`}
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: 22, color: '#0f172a' }}>
                        {activeUserProfile.firstName} {activeUserProfile.lastName}
                      </h3>
                      <p style={{ margin: '8px 0 0', color: '#64748b', fontSize: 14 }}>{activeUserProfile.email}</p>
                    </div>

                    <div style={{ display: 'grid', gap: 12, textAlign: 'left' }}>
                      <div>
                        <p style={{ margin: '0 0 4px', color: '#475569', fontWeight: 700 }}>Project Context</p>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: '#e2e8f0',
                            color: '#475569',
                            borderRadius: 9999,
                            padding: '8px 12px',
                            fontSize: 13,
                            fontWeight: 700,
                          }}
                        >
                          {activeUserProfile.project}
                        </span>
                      </div>
                      <div>
                        <p style={{ margin: '0 0 4px', color: '#475569', fontWeight: 700 }}>Permission Level</p>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: '#eff6ff',
                            color: '#0f172a',
                            borderRadius: 9999,
                            padding: '8px 12px',
                            fontSize: 13,
                            fontWeight: 700,
                          }}
                        >
                          {activeUserProfile.role}
                        </span>
                      </div>
                      <div>
                        <p style={{ margin: '0 0 4px', color: '#475569', fontWeight: 700 }}>Address</p>
                        <p style={{ margin: 0, color: '#64748b', fontSize: 14 }}>{activeUserProfile.address}</p>
                      </div>
                      <div>
                        <p style={{ margin: '0 0 4px', color: '#475569', fontWeight: 700 }}>Phone Number</p>
                        <p style={{ margin: 0, color: '#64748b', fontSize: 14 }}>{activeUserProfile.phone}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveUserProfile(null)}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: 12,
                        border: 'none',
                        backgroundColor: '#0f172a',
                        color: '#ffffff',
                        cursor: 'pointer',
                        fontWeight: 700,
                      }}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div style={{ paddingTop: 18, borderTop: '1px solid #e2e8f0' }}>
            <button
              type="button"
              style={{
                width: '100%',
                padding: '14px 18px',
                borderRadius: 14,
                border: 'none',
                backgroundColor: '#0ea5e9',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 10px 20px rgba(14, 165, 233, 0.18)',
              }}
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
