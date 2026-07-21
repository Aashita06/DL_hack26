import { useState } from 'react';
import HomePage from './pages/HomePage';
import SelfServicePage from './pages/SelfServicePage';
import CatalogPage from './pages/CatalogPage';
import LineagePage from './pages/LineagePage';
import ReportsPage from './pages/ReportsPage';
import AuditPage from './pages/AuditPage';
import { navItems } from './data';

function LoginPage({ onLogin }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        margin: 0,
        padding: 0,
        display: 'flex',
        overflow: 'hidden',
        background:
          'radial-gradient(circle at top left, #fdf8ee 0%, #f4efe2 45%, #ece6d8 100%)',
      }}
    >
      <div
        style={{
          width: 440,
          flexShrink: 0,
          background:
            'linear-gradient(145deg, #15182c 0%, #1b2743 45%, #0f3460 100%)',
          padding: '60px 46px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          color: '#fff',
          position: 'relative',
          boxShadow:
            'inset -1px 0 0 rgba(255,255,255,0.06), 0 20px 60px rgba(12, 18, 35, 0.18)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 30,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              background: 'rgba(126,200,227,0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
              boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
            }}
          >
            ◈
          </div>
          <div style={{ fontSize: 21, fontWeight: 600, letterSpacing: -0.4 }}>
            DataLens AI
          </div>
        </div>
        <div
          style={{
            fontSize: 34,
            fontWeight: 600,
            lineHeight: 1.15,
            marginBottom: 12,
            letterSpacing: -0.8,
          }}
        >
          Your data,
          <br />
          explained.
        </div>
        <div
          style={{
            fontSize: 13,
            lineHeight: 1.75,
            opacity: 0.72,
            marginBottom: 30,
            maxWidth: 300,
          }}
        >
          Self-service analytics and automated data lineage for business teams.
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            'Ask questions in plain English',
            'Automatic column-level lineage',
            'Visual analytics from prompts',
          ].map((t, i) => (
            <div
              key={i}
              style={{ display: 'flex', alignItems: 'center', gap: 10 }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 3,
                  background: '#7ec8e3',
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 12, opacity: 0.7 }}>{t}</span>
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          flex: 1,
          background: 'rgba(255,255,255,0.68)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 56,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 360,
            background: 'rgba(255,255,255,0.86)',
            border: '1px solid rgba(112, 110, 104, 0.12)',
            borderRadius: 22,
            padding: 30,
            boxShadow: '0 20px 45px rgba(15, 23, 42, 0.08)',
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              marginBottom: 6,
              letterSpacing: -0.4,
              color: '#1f2337',
            }}
          >
            Welcome back
          </div>
          <div style={{ fontSize: 13, color: '#7a786f', marginBottom: 24 }}>
            Sign in to your workspace
          </div>
          <button
            onClick={onLogin}
            style={{
              width: '100%',
              height: 44,
              fontSize: 13,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              marginBottom: 14,
              background: 'linear-gradient(135deg, #1a1a2e 0%, #243a63 100%)',
              color: '#fff',
              border: 'none',
              borderRadius: 12,
              cursor: 'pointer',
              fontWeight: 600,
              boxShadow: '0 8px 20px rgba(26, 26, 46, 0.16)',
            }}
          >
            Sign in with corporate SSO
          </button>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              margin: '18px 0',
              color: '#b4b2a9',
              fontSize: 12,
            }}
          >
            <div style={{ flex: 1, height: 0.5, background: '#e8e7e3' }} />
            or
            <div style={{ flex: 1, height: 0.5, background: '#e8e7e3' }} />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label
              style={{
                fontSize: 12,
                color: '#888780',
                display: 'block',
                marginBottom: 5,
                fontWeight: 500,
              }}
            >
              Email
            </label>
            <input
              type="email"
              placeholder="you@bank.com"
              style={{
                width: '100%',
                fontSize: 13,
                padding: '11px 12px',
                border: '1px solid #d8d3c8',
                borderRadius: 10,
                background: '#fff',
                boxSizing: 'border-box',
                outline: 'none',
              }}
            />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label
              style={{
                fontSize: 12,
                color: '#888780',
                display: 'block',
                marginBottom: 5,
                fontWeight: 500,
              }}
            >
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              style={{
                width: '100%',
                fontSize: 13,
                padding: '11px 12px',
                border: '1px solid #d8d3c8',
                borderRadius: 10,
                background: '#fff',
                boxSizing: 'border-box',
                outline: 'none',
              }}
            />
          </div>
          <button
            onClick={onLogin}
            style={{
              width: '100%',
              height: 44,
              fontSize: 13,
              fontWeight: 500,
              background: 'linear-gradient(135deg, #2c2c2a 0%, #4a493f 100%)',
              color: '#fff',
              border: 'none',
              borderRadius: 12,
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(44, 44, 42, 0.14)',
            }}
          >
            Sign in
          </button>
          <div
            style={{
              textAlign: 'center',
              marginTop: 14,
              fontSize: 12,
              color: '#b4b2a9',
            }}
          >
            Contact admin for access requests
          </div>
        </div>
      </div>
    </div>
  );
}

function Sidebar({ page, setPage }) {
  return (
    <div
      style={{
        width: 220,
        flexShrink: 0,
        background: 'linear-gradient(180deg, #f8f7f4 0%, #f3f1ec 100%)',
        borderRight: '1px solid #e8e7e3',
        padding: '20px 14px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '0 10px',
          marginBottom: 28,
        }}
      >
        <span style={{ fontSize: 18, color: '#534AB7' }}>◈</span>
        <span style={{ fontSize: 14, fontWeight: 500, letterSpacing: -0.3 }}>
          DataLens AI
        </span>
      </div>
      <div
        style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}
      >
        {navItems.map((n) => (
          <button
            key={n.id}
            onClick={() => setPage(n.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              border: 'none',
              borderRadius: 10,
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: page === n.id ? 600 : 400,
              textAlign: 'left',
              background: page === n.id ? '#EEEDFE' : 'transparent',
              color: page === n.id ? '#534AB7' : '#5f5e5a',
              boxShadow:
                page === n.id ? 'inset 0 0 0 1px rgba(83,74,183,0.12)' : 'none',
            }}
          >
            <span style={{ fontSize: 14, width: 18, textAlign: 'center' }}>
              {n.icon}
            </span>
            {n.label}
          </button>
        ))}
      </div>
      <div
        style={{
          borderTop: '0.5px solid #e8e7e3',
          paddingTop: 14,
          marginTop: 8,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '0 12px',
          }}
        >
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: '50%',
              background: '#EEEDFE',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
              fontWeight: 500,
              color: '#534AB7',
            }}
          >
            PS
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 500 }}>Priya S.</div>
            <div style={{ fontSize: 11, color: '#b4b2a9' }}>Audit team</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState('home');

  if (!loggedIn) return <LoginPage onLogin={() => setLoggedIn(true)} />;

  const pages = {
    home: <HomePage />,
    selfservice: <SelfServicePage />,
    catalog: <CatalogPage />,
    lineage: <LineagePage />,
    reports: <ReportsPage />,
    audit: <AuditPage />,
  };

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        width: '100vw',
        margin: 0,
        padding: 0,
        overflow: 'hidden',
        background: '#fcfbf8',
        fontSize: 14,
        color: '#2c2c2a',
      }}
    >
      <Sidebar page={page} setPage={setPage} />
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
        }}
      >
        {pages[page]}
      </div>
    </div>
  );
}
