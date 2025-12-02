import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(
  cors({
    origin: 'https://www.google.com', // change this to your allowed origin
    credentials: true,
  })
); // allow all origins
app.use(express.json());

// temp in-memory DB
const items = [];

// Add item via query params
app.get('/add-item', (req, res) => {
  const item = req.query.item;
  if (!item) return res.status(400).json({ message: 'item is required' });

  items.push(item);
  console.log('ITEM SAVED →', item);

  res.json({ message: 'Item saved', items });
});

// Get all items
app.get('/all-items', (_req, res) => {
  res.json({ items });
});

app.listen(PORT, () => {
  console.log(`Server running → http://localhost:${PORT}`);
});
