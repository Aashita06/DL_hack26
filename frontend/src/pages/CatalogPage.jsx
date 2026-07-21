import { useState } from 'react';
import Badge from '../components/Badge';
import { catalogTables } from '../data';

export default function CatalogPage() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const filtered = catalogTables.filter(
    (t) =>
      t.name.includes(search.toLowerCase()) ||
      t.domain.toLowerCase().includes(search.toLowerCase()),
  );
  const cols = {
    party: [
      {
        name: 'party_id',
        type: 'UUID',
        desc: 'Unique counterparty identifier',
        pii: false,
      },
      {
        name: 'party_name',
        type: 'VARCHAR',
        desc: 'Legal name of entity',
        pii: true,
      },
      {
        name: 'country_code',
        type: 'CHAR(2)',
        desc: 'ISO 3166 country of domicile',
        pii: false,
      },
      {
        name: 'status',
        type: 'VARCHAR',
        desc: 'ACTIVE, INACTIVE, or SUSPENDED',
        pii: false,
      },
      {
        name: 'onboarding_date',
        type: 'DATE',
        desc: 'Date party was onboarded',
        pii: false,
      },
      {
        name: 'entity_type',
        type: 'VARCHAR',
        desc: 'INDIVIDUAL, CORPORATE, or SPV',
        pii: false,
      },
    ],
  };

  return (
    <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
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
              Data catalog
            </div>
            <div style={{ fontSize: 12, color: '#888780', marginTop: 2 }}>
              {catalogTables.length} tables across{' '}
              {new Set(catalogTables.map((t) => t.domain)).size} domains
            </div>
          </div>
          <input
            type="text"
            placeholder="Search tables or domains..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: 220,
              fontSize: 12,
              padding: '8px 12px',
              border: '0.5px solid #d3d1c7',
              borderRadius: 8,
              background: '#fff',
              boxSizing: 'border-box',
            }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            gap: 8,
            marginBottom: 16,
            flexWrap: 'wrap',
          }}
        >
          {[
            'All',
            'Core',
            'Compliance',
            'Payments',
            'Audit',
            'Risk',
            'Market',
          ].map((d) => (
            <button
              key={d}
              onClick={() => setSearch(d === 'All' ? '' : d)}
              style={{
                fontSize: 11,
                padding: '5px 14px',
                borderRadius: 8,
                border: '0.5px solid #e8e7e3',
                background:
                  search.toLowerCase() === d.toLowerCase() ||
                  (d === 'All' && !search)
                    ? '#EEEDFE'
                    : '#fff',
                color:
                  search.toLowerCase() === d.toLowerCase() ||
                  (d === 'All' && !search)
                    ? '#534AB7'
                    : '#5f5e5a',
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              {d}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map((t, i) => (
            <div
              key={i}
              onClick={() => setSelected(selected === t.name ? null : t.name)}
              style={{
                background: '#fff',
                border:
                  selected === t.name
                    ? '1.5px solid #534AB7'
                    : '0.5px solid #e8e7e3',
                borderRadius: 12,
                padding: '14px 18px',
                cursor: 'pointer',
                transition: 'border-color 0.15s',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 6,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 500,
                      fontFamily: 'monospace',
                    }}
                  >
                    {t.name}
                  </span>
                  <Badge
                    variant={
                      t.domain === 'Core'
                        ? 'accent'
                        : t.domain === 'Compliance'
                          ? 'purple'
                          : t.domain === 'Audit'
                            ? 'warning'
                            : t.domain === 'Risk'
                              ? 'coral'
                              : t.domain === 'Payments'
                                ? 'success'
                                : 'default'
                    }
                  >
                    {t.domain}
                  </Badge>
                  {t.certified && <Badge variant="success">✓ Certified</Badge>}
                </div>
                <span style={{ fontSize: 11, color: '#b4b2a9' }}>
                  {t.cols} columns · Updated {t.updated}
                </span>
              </div>
              <div style={{ fontSize: 12, color: '#888780', lineHeight: 1.5 }}>
                {t.desc}
              </div>
              {selected === t.name && cols[t.name] && (
                <div
                  style={{
                    marginTop: 12,
                    borderTop: '0.5px solid #f0f0ec',
                    paddingTop: 12,
                  }}
                >
                  <div
                    style={{ fontSize: 12, fontWeight: 500, marginBottom: 8 }}
                  >
                    Columns
                  </div>
                  <table
                    style={{
                      width: '100%',
                      fontSize: 12,
                      borderCollapse: 'collapse',
                    }}
                  >
                    <thead>
                      <tr style={{ color: '#888780' }}>
                        <th
                          style={{
                            textAlign: 'left',
                            padding: '4px 0',
                            fontWeight: 500,
                            borderBottom: '0.5px solid #f0f0ec',
                          }}
                        >
                          Name
                        </th>
                        <th
                          style={{
                            textAlign: 'left',
                            padding: '4px 8px',
                            fontWeight: 500,
                            borderBottom: '0.5px solid #f0f0ec',
                          }}
                        >
                          Type
                        </th>
                        <th
                          style={{
                            textAlign: 'left',
                            padding: '4px 0',
                            fontWeight: 500,
                            borderBottom: '0.5px solid #f0f0ec',
                          }}
                        >
                          Description
                        </th>
                        <th
                          style={{
                            textAlign: 'center',
                            padding: '4px 0',
                            fontWeight: 500,
                            borderBottom: '0.5px solid #f0f0ec',
                          }}
                        >
                          PII
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {cols[t.name].map((c, j) => (
                        <tr key={j}>
                          <td
                            style={{
                              padding: '6px 0',
                              fontFamily: 'monospace',
                              fontWeight: 500,
                            }}
                          >
                            {c.name}
                          </td>
                          <td style={{ padding: '6px 8px', color: '#888780' }}>
                            {c.type}
                          </td>
                          <td style={{ padding: '6px 0', color: '#5f5e5a' }}>
                            {c.desc}
                          </td>
                          <td style={{ padding: '6px 0', textAlign: 'center' }}>
                            {c.pii ? <Badge variant="coral">PII</Badge> : '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
