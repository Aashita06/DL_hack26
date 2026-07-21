import express from 'express';

const app = express();
const port = 5000;

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'DataLens API is running' });
});

app.get('/api/dashboard', (req, res) => {
  res.json({
    queries: 148,
    views: 55,
    tables: 42,
    lineageEdges: 318,
  });
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
