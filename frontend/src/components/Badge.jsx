export default function Badge({ children, variant = 'default' }) {
  const styles = {
    default: { background: '#f0f0ec', color: '#5f5e5a' },
    accent: { background: '#E6F1FB', color: '#185FA5' },
    success: { background: '#EAF3DE', color: '#3B6D11' },
    warning: { background: '#FAEEDA', color: '#854F0B' },
    purple: { background: '#EEEDFE', color: '#534AB7' },
    coral: { background: '#FAECE7', color: '#993C1D' },
    danger: { background: '#FCEBEB', color: '#A32D2D' },
  };
  const s = styles[variant] || styles.default;

  return (
    <span
      style={{
        fontSize: 11,
        padding: '3px 10px',
        borderRadius: 10,
        fontWeight: 500,
        whiteSpace: 'nowrap',
        ...s,
      }}
    >
      {children}
    </span>
  );
}
