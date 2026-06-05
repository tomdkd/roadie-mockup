import { AppShell } from '../components/AppShell';

export default function Me() {
  return (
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
          Profile
        </p>
        <h1 style={{ margin: '12px 0 0', color: '#0f172a', fontSize: 32 }}>My Account</h1>
      </div>

      <div
        style={{
          height: 'calc(100vh - 160px)',
          overflowY: 'auto',
          minHeight: 0,
          paddingRight: 4,
        }}
      >
        <div className="profile-page-grid" style={{ display: 'grid', gap: 24 }}>
          <section
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 16,
              padding: 24,
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginBottom: 24 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                <div
                  style={{
                    width: 96,
                    height: 96,
                    borderRadius: '50%',
                    backgroundColor: '#e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 36,
                    fontWeight: 700,
                    color: '#0f172a',
                    marginBottom: 16,
                  }}
                >
                  T
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#0f172a' }}>Thomas</div>
                  <div style={{ marginTop: 6, color: '#64748b', fontSize: 14 }}>Band Administrator</div>
                </div>
              </div>

              <button
                type="button"
                style={{
                  border: '1px solid #e2e8f0',
                  backgroundColor: '#ffffff',
                  borderRadius: 12,
                  padding: '10px 16px',
                  color: '#0f172a',
                  fontWeight: 700,
                  cursor: 'pointer',
                  alignSelf: 'start',
                  boxShadow: '0 2px 8px rgba(15, 23, 42, 0.08)',
                }}
              >
                Edit Profile
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gap: 16,
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              }}
            >
              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: 12, fontWeight: 700, marginBottom: 8 }}>First Name</label>
                <div style={{ padding: '14px 16px', borderRadius: 12, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#0f172a' }}>
                  Thomas
                </div>
              </div>
              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: 12, fontWeight: 700, marginBottom: 8 }}>Last Name</label>
                <div style={{ padding: '14px 16px', borderRadius: 12, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#0f172a' }}>
                  Dominik
                </div>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: 12, fontWeight: 700, marginBottom: 8 }}>Email</label>
                <div style={{ padding: '14px 16px', borderRadius: 12, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#0f172a' }}>
                  thomas@roadie-app.com
                </div>
              </div>
              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: 12, fontWeight: 700, marginBottom: 8 }}>Phone</label>
                <div style={{ padding: '14px 16px', borderRadius: 12, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#0f172a' }}>
                  +33 6 12 34 56 78
                </div>
              </div>
              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: 12, fontWeight: 700, marginBottom: 8 }}>Location</label>
                <div style={{ padding: '14px 16px', borderRadius: 12, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', color: '#0f172a' }}>
                  La Bassée / Lille Area, FR
                </div>
              </div>
            </div>
          </section>

          <div style={{ display: 'grid', gap: 24 }}>
            <section
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 16,
                padding: 24,
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
                display: 'grid',
                gap: 18,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#0f172a' }}>Stuck In Yesterday</div>
                  <div style={{ marginTop: 8, color: '#475569', fontSize: 14 }}>Role: Drummer / Batteur</div>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#dcfce7',
                    color: '#166534',
                    borderRadius: 9999,
                    padding: '8px 14px',
                    fontSize: 12,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Active Roster
                </span>
              </div>

              <ul style={{ margin: 0, paddingLeft: 20, color: '#475569', fontSize: 14, lineHeight: 1.75 }}>
                <li>Latest Release: "Bad Day" Single & Music Video (March 10, 2026).</li>
                <li>Upcoming Shows: Rehearsals scheduled for June, concerts pending for Reims & Paris.</li>
              </ul>
            </section>

            <section
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 16,
                padding: 24,
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
                display: 'grid',
                gap: 18,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#0f172a' }}>Youth Collapse</div>
                  <div style={{ marginTop: 8, color: '#475569', fontSize: 14 }}>Role: Project Creator / Songwriter</div>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#ede9fe',
                    color: '#6d28d9',
                    borderRadius: 9999,
                    padding: '8px 14px',
                    fontSize: 12,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Writing & Concepts
                </span>
              </div>

              <div
                style={{
                  backgroundColor: '#f8fafc',
                  borderRadius: 14,
                  border: '1px solid #e2e8f0',
                  padding: 18,
                  color: '#475569',
                  fontSize: 14,
                  lineHeight: 1.75,
                }}
              >
                Pop Punk / Easycore project focused on fictional storytelling narratives. All lyrics configured strictly in English.
              </div>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
