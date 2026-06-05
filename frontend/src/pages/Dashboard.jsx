import { AppShell } from '../components/AppShell';

export default function Dashboard() {
  const syncServices = [
    { name: 'Musicbrainz', status: 'last check: 2m ago' },
    { name: 'Spotify', status: 'last check: 5m ago' },
    { name: 'Deezer', status: 'last check: 12m ago' },
    { name: 'Apple Music', status: 'last check: 1a ago' },
  ];

  return (
    <AppShell>
      <div style={{ marginBottom: 24 }}>
        <p style={{ margin: 0, color: '#0f172a', textTransform: 'uppercase', letterSpacing: 1.2, fontSize: 12 }}>
          Overview
        </p>
        <h1 style={{ margin: '12px 0 0', color: '#0f172a', fontSize: 32 }}>Dashboard</h1>
      </div>

      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: 12,
          padding: 24,
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
          marginBottom: 24,
        }}
      >
        <p style={{ margin: 0, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1.2, fontSize: 12, fontWeight: 700 }}>
          Synchronization Status
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginTop: 20 }}>
          {syncServices.map((service) => (
            <div
              key={service.name}
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: 8,
                padding: '12px 16px',
                minHeight: 64,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                    animation: 'pulseGlow 2s infinite',
                    flexShrink: 0,
                  }}
                />
                <div style={{ color: '#0f172a', fontWeight: 700, fontSize: 15 }}>{service.name}</div>
              </div>
              <div
                style={{
                  backgroundColor: '#e2e8f0',
                  color: '#64748b',
                  borderRadius: 6,
                  padding: '4px 8px',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  whiteSpace: 'nowrap',
                }}
              >
                {service.status}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.9fr 1fr', gap: 24, marginTop: 24 }}>
        <section
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 12,
            padding: 24,
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
          }}
        >
          <h2
            style={{
              margin: 0,
              color: '#94a3b8',
              textTransform: 'uppercase',
              fontWeight: 700,
              fontSize: '0.85rem',
              letterSpacing: 1,
              marginBottom: 20,
            }}
          >
            RELEASE & MEDIA TRACKER
          </h2>
          <div style={{ display: 'grid', rowGap: 20 }}>
            <div style={{ display: 'grid', rowGap: 10, paddingBottom: 20, borderBottom: '1px solid #f1f5f9' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                <div>
                  <div style={{ color: '#0f172a', fontWeight: 700, fontSize: 15 }}>Single: "Bad Day"</div>
                  <div style={{ color: '#64748b', fontSize: 14 }}>Official music video launched.</div>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#dcfce7',
                    color: '#166534',
                    borderRadius: 9999,
                    padding: '6px 12px',
                    fontSize: 12,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Released
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', rowGap: 14, paddingBottom: 20, borderBottom: '1px solid #f1f5f9' }}>
              <div style={{ color: '#0f172a', fontWeight: 700, fontSize: 15 }}>Next EP / Single</div>
              <div style={{ display: 'grid', rowGap: 12 }}>
                <div
                  style={{
                    height: 12,
                    borderRadius: 9999,
                    backgroundColor: '#e2e8f0',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ width: '65%', height: '100%', backgroundColor: '#0ea5e9' }} />
                </div>
                <div style={{ color: '#475569', fontSize: 14 }}>Drum tracking complete, mixing in progress</div>
              </div>
            </div>

            <div style={{ display: 'grid', rowGap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                <div>
                  <div style={{ color: '#0f172a', fontWeight: 700, fontSize: 15 }}>Youth Collapse (Side Project)</div>
                  <div style={{ color: '#64748b', fontSize: 14 }}>Lyrics and fictional storytelling narrative setup.</div>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#fde68a',
                    color: '#92400e',
                    borderRadius: 9999,
                    padding: '6px 12px',
                    fontSize: 12,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Writing & Concepts
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 12,
            padding: 24,
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <h2
            style={{
              margin: 0,
              color: '#94a3b8',
              textTransform: 'uppercase',
              fontWeight: 700,
              fontSize: '0.85rem',
              letterSpacing: 1,
            }}
          >
            GIG & TOUR PLANNER
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ padding: 16, borderRadius: 16, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div>
                  <div style={{ color: '#0f172a', fontWeight: 700, fontSize: 15 }}>June 12</div>
                  <div style={{ color: '#64748b', fontSize: 14 }}>Full Dress Rehearsal (Lille)</div>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#dcfce7',
                    color: '#166534',
                    borderRadius: 9999,
                    padding: '6px 12px',
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  Confirmed
                </span>
              </div>
            </div>

            <div style={{ padding: 16, borderRadius: 16, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div>
                  <div style={{ color: '#0f172a', fontWeight: 700, fontSize: 15 }}>October</div>
                  <div style={{ color: '#64748b', fontSize: 14 }}>Live Gig (Reims)</div>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#ffedd5',
                    color: '#9a3412',
                    borderRadius: 9999,
                    padding: '6px 12px',
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  In Discussion
                </span>
              </div>
            </div>

            <div style={{ padding: 16, borderRadius: 16, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div>
                  <div style={{ color: '#0f172a', fontWeight: 700, fontSize: 15 }}>November</div>
                  <div style={{ color: '#64748b', fontSize: 14 }}>Live Gig (Paris)</div>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#e2e8f0',
                    color: '#475569',
                    borderRadius: 9999,
                    padding: '6px 12px',
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  Pending Contract
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24, marginTop: 24 }}>
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 12,
            padding: 24,
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
          }}
        >
          <p style={{ margin: 0, color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700, fontSize: '0.85rem', letterSpacing: 1 }}>
            Monthly Streams
          </p>
          <p style={{ margin: '16px 0 0', color: '#0f172a', fontSize: 32, fontWeight: 800 }}>48.2k</p>
          <p style={{ margin: '8px 0 0', color: '#16a34a', fontSize: 14, fontWeight: 600 }}>+12% vs last month</p>
        </div>

        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 12,
            padding: 24,
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <p style={{ margin: 0, color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700, fontSize: '0.85rem', letterSpacing: 1 }}>
            Assets & EPK
          </p>
          <a
            href="#"
            style={{
              marginTop: 18,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#0f172a',
              color: '#ffffff',
              padding: '12px 16px',
              borderRadius: 12,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            Open Presskit Folder
          </a>
        </div>

        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 12,
            padding: 24,
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <p style={{ margin: 0, color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700, fontSize: '0.85rem', letterSpacing: 1 }}>
            Backline & Tech
          </p>
          <a
            href="#"
            style={{
              marginTop: 18,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#0f172a',
              color: '#ffffff',
              padding: '12px 16px',
              borderRadius: 12,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            View Tech Rider PDF
          </a>
        </div>
      </div>
    </AppShell>
  );
}
