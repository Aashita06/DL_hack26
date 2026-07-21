export default function MetricCard({ label, value, change, icon }) {
  const isPos = change && change.startsWith('+');

  return (
    <div
      style={{
        background: '#fff',
        border: '0.5px solid #e8e7e3',
        borderRadius: 12,
        padding: '16px 18px',
        flex: 1,
        minWidth: 0,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 8,
        }}
      >
        <span style={{ fontSize: 12, color: '#888780', fontWeight: 500 }}>
          {label}
        </span>
        <span style={{ fontSize: 16, opacity: 0.4 }}>{icon}</span>
      </div>
      <div
        style={{
          fontSize: 26,
          fontWeight: 500,
          letterSpacing: -1,
          marginBottom: 4,
        }}
      >
        {value}
      </div>
      {change && (
        <span
          style={{
            fontSize: 12,
            color: isPos ? '#3B6D11' : '#A32D2D',
            fontWeight: 500,
          }}
        >
          {change} this month
        </span>
      )}
    </div>
  );
}
