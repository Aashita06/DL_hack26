import Badge from '../components/Badge';
import { auditLogs } from '../data';

export default function AuditPage() {
  return (
    <div style={{ flex: 1, padding: '24px 28px', overflowY: 'auto' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 18,
        }}
      >
        <div>
          <div style={{ fontSize: 16, fontWeight: 500, letterSpacing: -0.3 }}>
            Audit log
          </div>
          <div style={{ fontSize: 12, color: '#888780', marginTop: 2 }}>
            Full trail of every action, request, and AI decision
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <select
            style={{
              fontSize: 12,
              padding: '8px 12px',
              border: '0.5px solid #d3d1c7',
              borderRadius: 8,
              background: '#fff',
            }}
          >
            <option>All actions</option>
            <option>AI generated</option>
            <option>View created</option>
            <option>Exports</option>
          </select>
          <button
            style={{
              fontSize: 12,
              padding: '8px 14px',
              border: '0.5px solid #1D9E75',
              borderRadius: 8,
              background: '#E1F5EE',
              color: '#0F6E56',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            ↓ Export
          </button>
        </div>
      </div>
      <div
        style={{
          background: '#fff',
          border: '0.5px solid #e8e7e3',
          borderRadius: 12,
          overflow: 'hidden',
        }}
      >
        <table
          style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse' }}
        >
          <thead>
            <tr style={{ background: '#fafaf8' }}>
              <th
                style={{
                  textAlign: 'left',
                  padding: '10px 14px',
                  borderBottom: '0.5px solid #e8e7e3',
                  fontWeight: 500,
                  color: '#888780',
                  width: 80,
                }}
              >
                Time
              </th>
              <th
                style={{
                  textAlign: 'left',
                  padding: '10px 14px',
                  borderBottom: '0.5px solid #e8e7e3',
                  fontWeight: 500,
                  color: '#888780',
                  width: 90,
                }}
              >
                User
              </th>
              <th
                style={{
                  textAlign: 'left',
                  padding: '10px 14px',
                  borderBottom: '0.5px solid #e8e7e3',
                  fontWeight: 500,
                  color: '#888780',
                  width: 110,
                }}
              >
                Action
              </th>
              <th
                style={{
                  textAlign: 'left',
                  padding: '10px 14px',
                  borderBottom: '0.5px solid #e8e7e3',
                  fontWeight: 500,
                  color: '#888780',
                }}
              >
                Detail
              </th>
              <th
                style={{
                  textAlign: 'center',
                  padding: '10px 14px',
                  borderBottom: '0.5px solid #e8e7e3',
                  fontWeight: 500,
                  color: '#888780',
                  width: 50,
                }}
              >
                AI
              </th>
              <th
                style={{
                  textAlign: 'center',
                  padding: '10px 14px',
                  borderBottom: '0.5px solid #e8e7e3',
                  fontWeight: 500,
                  color: '#888780',
                  width: 70,
                }}
              >
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {auditLogs.map((log, i) => (
              <tr key={i} style={{ borderBottom: '0.5px solid #f0f0ec' }}>
                <td
                  style={{
                    padding: '10px 14px',
                    color: '#888780',
                    fontSize: 11,
                  }}
                >
                  {log.time}
                </td>
                <td style={{ padding: '10px 14px', fontWeight: 500 }}>
                  {log.user}
                </td>
                <td style={{ padding: '10px 14px' }}>{log.action}</td>
                <td
                  style={{
                    padding: '10px 14px',
                    color: '#5f5e5a',
                    fontFamily: log.detail.includes('_')
                      ? 'monospace'
                      : 'inherit',
                    fontSize: 12,
                  }}
                >
                  {log.detail}
                </td>
                <td style={{ padding: '10px 14px', textAlign: 'center' }}>
                  {log.agent === 'AI' ? (
                    <Badge variant="purple">AI</Badge>
                  ) : (
                    <span style={{ color: '#b4b2a9' }}>—</span>
                  )}
                </td>
                <td style={{ padding: '10px 14px', textAlign: 'center' }}>
                  <Badge
                    variant={
                      log.status === 'success'
                        ? 'success'
                        : log.status === 'warning'
                          ? 'warning'
                          : 'accent'
                    }
                  >
                    {log.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
