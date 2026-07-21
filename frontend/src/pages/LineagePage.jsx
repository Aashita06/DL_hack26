import { useState } from 'react';
import Badge from '../components/Badge';

export default function LineagePage() {
  const [selected, setSelected] = useState('total_amount');
  const nodes = [
    {
      id: 'party',
      x: 20,
      y: 20,
      w: 130,
      h: 90,
      color: '#E1F5EE',
      border: '#1D9E75',
      textColor: '#0F6E56',
      cols: ['party_id', 'party_name', 'country_code'],
    },
    {
      id: 'account',
      x: 20,
      y: 140,
      w: 130,
      h: 70,
      color: '#E1F5EE',
      border: '#1D9E75',
      textColor: '#0F6E56',
      cols: ['account_id', 'party_id'],
    },
    {
      id: 'transaction',
      x: 20,
      y: 240,
      w: 130,
      h: 70,
      color: '#FAEEDA',
      border: '#BA7517',
      textColor: '#854F0B',
      cols: ['amount', 'txn_date'],
    },
    {
      id: 'party_summary',
      x: 200,
      y: 90,
      w: 150,
      h: 110,
      color: '#EEEDFE',
      border: '#534AB7',
      textColor: '#3C3489',
      cols: ['country_code', 'month', 'total_amount', 'party_count'],
      isCenter: true,
    },
    {
      id: 'audit_dash',
      x: 410,
      y: 100,
      w: 130,
      h: 70,
      color: '#E6F1FB',
      border: '#378ADD',
      textColor: '#185FA5',
      cols: ['volume_chart', 'alert_flag'],
    },
    {
      id: 'risk_report',
      x: 410,
      y: 200,
      w: 130,
      h: 70,
      color: '#FAECE7',
      border: '#D85A30',
      textColor: '#993C1D',
      cols: ['exposure', 'trend'],
    },
  ];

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
              Data lineage
            </div>
            <div style={{ fontSize: 12, color: '#888780', marginTop: 2 }}>
              Column-level data flow across your catalog
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              type="text"
              placeholder="Search table.column"
              style={{
                width: 180,
                fontSize: 12,
                padding: '8px 12px',
                border: '0.5px solid #d3d1c7',
                borderRadius: 8,
                background: '#fff',
                boxSizing: 'border-box',
              }}
            />
            <button
              style={{
                fontSize: 12,
                padding: '8px 14px',
                border: '0.5px solid #d3d1c7',
                borderRadius: 8,
                background: '#fff',
                cursor: 'pointer',
              }}
            >
              Fit to view
            </button>
          </div>
        </div>
        <div
          style={{
            background: '#fff',
            border: '0.5px solid #e8e7e3',
            borderRadius: 12,
            padding: 20,
          }}
        >
          <svg viewBox="0 0 560 330" width="100%" style={{ display: 'block' }}>
            <defs>
              <marker
                id="la"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path
                  d="M2 1L8 5L2 9"
                  fill="none"
                  stroke="context-stroke"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </marker>
            </defs>
            {nodes.map((n) => (
              <g key={n.id}>
                <rect
                  x={n.x}
                  y={n.y}
                  width={n.w}
                  height={n.h}
                  rx={10}
                  fill={n.color}
                  stroke={n.border}
                  strokeWidth={n.isCenter ? 1.5 : 0.5}
                />
                <text
                  x={n.x + n.w / 2}
                  y={n.y + 18}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="500"
                  fill={n.textColor}
                >
                  {n.id}
                </text>
                {n.cols.map((c, ci) => (
                  <g
                    key={c}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelected(c)}
                  >
                    <rect
                      x={n.x + 8}
                      y={n.y + 28 + ci * 18}
                      width={n.w - 16}
                      height={16}
                      rx={4}
                      fill={selected === c ? n.border : 'transparent'}
                      opacity={selected === c ? 0.15 : 1}
                    />
                    <text
                      x={n.x + 14}
                      y={n.y + 40 + ci * 18}
                      fontSize="11"
                      fill={selected === c ? n.border : n.textColor}
                      fontWeight={selected === c ? 500 : 400}
                      fontFamily="monospace"
                    >
                      {c}
                    </text>
                  </g>
                ))}
              </g>
            ))}
            <line
              x1={150}
              y1={65}
              x2={198}
              y2={130}
              stroke="#1D9E75"
              strokeWidth={selected === 'country_code' ? 2 : 0.8}
              markerEnd="url(#la)"
              opacity={selected === 'country_code' ? 1 : 0.4}
            />
            <line
              x1={150}
              y1={175}
              x2={198}
              y2={160}
              stroke="#1D9E75"
              strokeWidth={0.8}
              markerEnd="url(#la)"
              opacity={0.4}
            />
            <line
              x1={150}
              y1={260}
              x2={198}
              y2={180}
              stroke="#BA7517"
              strokeWidth={selected === 'total_amount' ? 2.5 : 0.8}
              markerEnd="url(#la)"
              opacity={selected === 'total_amount' ? 1 : 0.4}
            />
            <line
              x1={150}
              y1={278}
              x2={198}
              y2={195}
              stroke="#BA7517"
              strokeWidth={0.8}
              markerEnd="url(#la)"
              opacity={0.4}
            />
            <line
              x1={350}
              y1={140}
              x2={408}
              y2={135}
              stroke="#378ADD"
              strokeWidth={0.8}
              markerEnd="url(#la)"
              opacity={0.4}
            />
            <line
              x1={350}
              y1={165}
              x2={408}
              y2={230}
              stroke="#D85A30"
              strokeWidth={selected === 'total_amount' ? 2 : 0.8}
              markerEnd="url(#la)"
              opacity={selected === 'total_amount' ? 1 : 0.4}
            />
            <text
              x={280}
              y={310}
              textAnchor="middle"
              fontSize="11"
              fill="#888780"
            >
              {selected
                ? `Selected: ${selected}`
                : 'Click a column to trace lineage'}
            </text>
          </svg>
        </div>
      </div>
      <div
        style={{
          width: 220,
          flexShrink: 0,
          borderLeft: '0.5px solid #e8e7e3',
          padding: '24px 18px',
          background: '#fafaf8',
          overflowY: 'auto',
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>
          {selected || 'No selection'}
        </div>
        {selected === 'total_amount' && (
          <>
            <Badge variant="warning">SUM aggregate</Badge>
            <div
              style={{
                fontSize: 12,
                color: '#888780',
                lineHeight: 1.6,
                margin: '12px 0',
              }}
            >
              Computed as SUM of transaction.amount, joined through
              account.account_id, filtered to active parties.
            </div>
            <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 8 }}>
              Upstream sources
            </div>
            <div
              style={{
                fontSize: 11,
                fontFamily: 'monospace',
                padding: '6px 10px',
                background: '#fff',
                borderRadius: 6,
                border: '0.5px solid #e8e7e3',
                marginBottom: 6,
              }}
            >
              transaction.amount
            </div>
            <div
              style={{
                fontSize: 11,
                fontFamily: 'monospace',
                padding: '6px 10px',
                background: '#fff',
                borderRadius: 6,
                border: '0.5px solid #e8e7e3',
                marginBottom: 12,
              }}
            >
              account.account_id (join)
            </div>
            <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 8 }}>
              Downstream consumers
            </div>
            <div
              style={{
                fontSize: 11,
                fontFamily: 'monospace',
                padding: '6px 10px',
                background: '#fff',
                borderRadius: 6,
                border: '0.5px solid #e8e7e3',
                marginBottom: 14,
              }}
            >
              risk_report.exposure
            </div>
          </>
        )}
        <input
          type="text"
          placeholder="Ask about lineage..."
          style={{
            width: '100%',
            fontSize: 12,
            padding: '8px 10px',
            border: '0.5px solid #d3d1c7',
            borderRadius: 8,
            background: '#fff',
            marginBottom: 8,
            boxSizing: 'border-box',
          }}
        />
        <button
          style={{
            fontSize: 12,
            padding: '8px 14px',
            width: '100%',
            border: '0.5px solid #534AB7',
            borderRadius: 8,
            background: '#EEEDFE',
            color: '#534AB7',
            cursor: 'pointer',
            fontWeight: 500,
          }}
        >
          Impact analysis
        </button>
      </div>
    </div>
  );
}
