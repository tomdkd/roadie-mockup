import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AppShell } from '../components/AppShell';

const venues = [
  {
    id: 'le-splendid',
    name: 'Le Splendid',
    location: 'Lille, FR',
    coordinates: { x: 150, y: 120 },
    contact: {
      name: 'Jean-Marc',
      role: 'Booking',
      email: 'jm@venue.com',
      phone: '+33 6 12 34 56 78',
    },
  },
  {
    id: 'la-cartonnerie',
    name: 'La Cartonnerie',
    location: 'Reims, FR',
    coordinates: { x: 280, y: 190 },
    contact: {
      name: 'Sophie',
      role: 'Booking',
      email: 'sophie@venue.com',
      phone: '+33 6 87 65 43 21',
    },
  },
  {
    id: 'le-point-ephemere',
    name: 'Le Point Éphémère',
    location: 'Paris, FR',
    coordinates: { x: 220, y: 240 },
    contact: {
      name: 'Aurélie',
      role: 'Booking',
      email: 'aurelie@venue.com',
      phone: '+33 6 34 56 78 90',
    },
  },
  {
    id: 'laeronef',
    name: "L'Aéronef",
    location: 'Lille, FR',
    coordinates: { x: 160, y: 110 },
    contact: {
      name: 'Camille',
      role: 'Booking',
      email: 'camille@aeronef.com',
      phone: '+33 6 11 22 33 44',
    },
  },
  {
    id: 'le-bataclan',
    name: 'Le Bataclan',
    location: 'Paris, FR',
    coordinates: { x: 225, y: 245 },
    contact: {
      name: 'Mathieu',
      role: 'Booking',
      email: 'mathieu@bataclan.com',
      phone: '+33 6 55 44 33 22',
    },
  },
  {
    id: 'la-laiterie',
    name: 'La Laiterie',
    location: 'Strasbourg, FR',
    coordinates: { x: 420, y: 180 },
    contact: {
      name: 'Nina',
      role: 'Booking',
      email: 'nina@laiterie.com',
      phone: '+33 6 77 88 99 00',
    },
  },
  {
    id: 'le-transbordeur',
    name: 'Le Transbordeur',
    location: 'Lyon, FR',
    coordinates: { x: 310, y: 310 },
    contact: {
      name: 'Julien',
      role: 'Booking',
      email: 'julien@transbordeur.com',
      phone: '+33 6 09 08 07 06',
    },
  },
  {
    id: 'le-ninkasi',
    name: 'Le Ninkasi',
    location: 'Lyon, FR',
    coordinates: { x: 305, y: 320 },
    contact: {
      name: 'Elise',
      role: 'Booking',
      email: 'elise@ninkasi.com',
      phone: '+33 6 13 24 35 46',
    },
  },
];

const getTransform = (activeCoordinates) => {
  const centerX = 250;
  const centerY = 200;
  const dx = centerX - activeCoordinates.x;
  const dy = centerY - activeCoordinates.y;
  return `translate(${dx} ${dy})`;
};

export default function MapPage() {
  const [query, setQuery] = useState('');
  const [activeVenueId, setActiveVenueId] = useState(venues[0].id);
  const [hoveredVenueId, setHoveredVenueId] = useState(null);

  const activeVenue = venues.find((venue) => venue.id === activeVenueId) || venues[0];

  const filteredVenues = useMemo(() => {
    if (!query.trim()) {
      return venues;
    }

    const lowerQuery = query.toLowerCase();
    return venues.filter((venue) => {
      return (
        venue.name.toLowerCase().includes(lowerQuery) ||
        venue.location.toLowerCase().includes(lowerQuery) ||
        venue.contact.name.toLowerCase().includes(lowerQuery) ||
        venue.contact.email.toLowerCase().includes(lowerQuery)
      );
    });
  }, [query]);

  const hoveredVenue = hoveredVenueId ? venues.find((venue) => venue.id === hoveredVenueId) : null;
  const hoveredVenueIndex = hoveredVenueId ? filteredVenues.findIndex((venue) => venue.id === hoveredVenueId) : -1;

  return (
    <>
      <style>{`
        @keyframes mapPinPulse {
          0% {
            transform: scale(1);
            opacity: 0.9;
          }
          100% {
            transform: scale(2.4);
            opacity: 0;
          }
        }

        .active-pin-pulse {
          animation: mapPinPulse 2s infinite ease-out;
          transform-box: fill-box;
          transform-origin: center;
        }
      `}</style>
      <AppShell>
      <div style={{ marginBottom: 24 }}>
        <p
          style={{
            margin: 0,
            color: '#0f172a',
            textTransform: 'uppercase',
            letterSpacing: 1.2,
            fontSize: 12,
          }}
        >
          Venue Map
        </p>
        <h1 style={{ margin: '12px 0 0', color: '#0f172a', fontSize: 32 }}>Interactive Map</h1>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          flex: 1,
          minHeight: 0,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: 8,
            padding: '12px 16px',
            boxShadow: '0 10px 25px rgba(15, 23, 42, 0.05)',
            maxWidth: 720,
          }}
        >
          <Search size={18} color="#64748b" />
          <input
            type="text"
            placeholder="Search a venue, city or contact..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            style={{
              border: 'none',
              outline: 'none',
              width: '100%',
              fontSize: 15,
              color: '#0f172a',
              backgroundColor: 'transparent',
            }}
          />
        </div>

        <div
          style={{
            position: 'relative',
            display: 'flex',
            gap: 24,
            height: 'calc(100vh - 160px)',
            maxHeight: '60vh',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '30%',
              minWidth: 280,
              maxWidth: 320,
              height: '100%',
              backgroundColor: '#ffffff',
              borderRadius: 12,
              padding: 20,
              boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
              overflowX: 'hidden',
            }}
          >
            <p
              style={{
                margin: 0,
                textTransform: 'uppercase',
                fontWeight: 700,
                fontSize: '0.85rem',
                color: '#94a3b8',
                letterSpacing: 1.2,
                marginBottom: 16,
              }}
            >
              Logged Venues & Gig History
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1, minHeight: 0, paddingRight: 4 }}>
              {filteredVenues.map((venue) => {
                const isActive = venue.id === activeVenueId;
                const isHovered = venue.id === hoveredVenueId;

                return (
                  <button
                    key={venue.id}
                    type="button"
                    onClick={() => setActiveVenueId(venue.id)}
                    onMouseEnter={() => setHoveredVenueId(venue.id)}
                    onMouseLeave={() => setHoveredVenueId(null)}
                    style={{
                      position: 'relative',
                      width: '100%',
                      textAlign: 'left',
                      border: '1px solid transparent',
                      borderRadius: 14,
                      padding: 18,
                      backgroundColor: isActive ? '#eff6ff' : '#f8fafc',
                      boxShadow: isActive ? '0 8px 20px rgba(59, 130, 246, 0.12)' : 'none',
                      cursor: 'pointer',
                      transition: 'background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                      <div>
                        <p style={{ margin: 0, color: '#0f172a', fontSize: 16, fontWeight: 700 }}>{venue.name}</p>
                        <p style={{ margin: '8px 0 0', color: '#475569', fontSize: 13 }}>{venue.location}</p>
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: isActive ? '#2563eb' : '#64748b',
                          fontWeight: 700,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {isActive ? 'Focused' : 'View'}
                      </div>
                    </div>

                  </button>
                );
              })}
            </div>
          </div>

          {hoveredVenue && (
            <div
              style={{
                position: 'absolute',
                top: Math.min(120 + hoveredVenueIndex * 92, 260),
                left: 340,
                width: 240,
                backgroundColor: '#0f172a',
                color: '#ffffff',
                borderRadius: 12,
                padding: 14,
                boxShadow: '0 18px 30px rgba(15, 23, 42, 0.22)',
                zIndex: 150,
                lineHeight: 1.5,
              }}
            >
              <p style={{ margin: 0, fontSize: 13, fontWeight: 700 }}>Contact: {hoveredVenue.contact.name}</p>
              <p style={{ margin: '8px 0 0', fontSize: 12, color: '#cbd5e1' }}>{hoveredVenue.contact.role}</p>
              <p style={{ margin: '10px 0 0', fontSize: 12 }}>{hoveredVenue.contact.email}</p>
              <p style={{ margin: '4px 0 0', fontSize: 12 }}>{hoveredVenue.contact.phone}</p>
            </div>
          )}

          <div
            style={{
              width: '70%',
              height: '100%',
              backgroundColor: '#ffffff',
              borderRadius: 12,
              boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)',
              overflow: 'hidden',
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <svg
              viewBox="0 0 500 400"
              style={{ width: '100%', height: '100%', display: 'block' }}
              aria-label="Interactive venue map"
            >
              <rect x="0" y="0" width="500" height="400" fill="#f8fafc" />
              <g transform={getTransform(activeVenue.coordinates)} style={{ transition: 'transform 0.35s ease' }}>
                <rect x="18" y="18" width="464" height="364" rx="24" fill="#e2e8f0" />
                <path
                  d="M56 280C78 250 126 226 168 192C210 158 248 148 286 134C324 120 368 130 406 150C444 170 470 210 478 246C486 282 448 312 402 316C356 320 308 312 262 306C216 300 160 300 130 280C100 260 72 296 56 280Z"
                  fill="#cbd5e1"
                  opacity="0.9"
                />
                <circle cx="150" cy="120" r="10" fill="#2563eb" opacity="0.25" />
                <circle cx="280" cy="190" r="10" fill="#2563eb" opacity="0.25" />
                <circle cx="220" cy="240" r="10" fill="#2563eb" opacity="0.25" />
                <g>
                  {venues.map((venue) => {
                    const active = venue.id === activeVenueId;
                    return (
                      <g key={venue.id}>
                        {active && (
                          <circle
                            cx={venue.coordinates.x}
                            cy={venue.coordinates.y}
                            r={22}
                            fill="none"
                            stroke="#2563eb"
                            strokeWidth="2"
                            opacity="0.35"
                            className="active-pin-pulse"
                          />
                        )}
                        <circle
                          cx={venue.coordinates.x}
                          cy={venue.coordinates.y}
                          r={active ? 16 : 11}
                          fill={active ? '#2563eb' : '#0f172a'}
                          opacity={active ? 1 : 0.85}
                        />
                        <circle
                          cx={venue.coordinates.x}
                          cy={venue.coordinates.y}
                          r={active ? 30 : 18}
                          fill="none"
                          stroke={active ? '#93c5fd' : '#94a3b8'}
                          strokeWidth={active ? 2 : 1}
                          opacity={active ? 0.42 : 0.18}
                        />
                      </g>
                    );
                  })}
                </g>
              </g>
            </svg>

            <div
              style={{
                position: 'absolute',
                bottom: 20,
                left: 20,
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                borderRadius: 12,
                padding: '14px 18px',
                boxShadow: '0 14px 30px rgba(15, 23, 42, 0.12)',
                color: '#0f172a',
                fontSize: 13,
                maxWidth: 'calc(100% - 40px)',
              }}
            >
              <p style={{ margin: 0, fontWeight: 700 }}>{activeVenue.name}</p>
              <p style={{ margin: '6px 0 0', color: '#64748b' }}>{activeVenue.location}</p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
    </>
  );
}
