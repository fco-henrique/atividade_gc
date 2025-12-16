const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');
const { ObjectId } = require('mongodb');

const app = express();
const PORT = 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';
const DB_NAME = 'mydatabase';

app.use(cors());
app.use(express.json());

let db;

MongoClient.connect(MONGO_URI)
  .then(client => {
    db = client.db(DB_NAME);
    console.log('Connected to MongoDB');
  })
  .catch(err => console.error(err));

app.get('/', (req, res) => {
  res.send('API funcionando');
});

app.get('/items', async (req, res) => {
  const items = await db.collection('items').find().toArray();
  res.json(items);
});

app.post('/items', async (req, res) => {
  const item = req.body;
  await db.collection('items').insertOne(item);
  res.status(201).json({ message: 'Item salvo com sucesso', item });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

app.delete('/items/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await db
      .collection('items')
      .deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Item não encontrado' });
    }

    res.json({ message: 'Item excluído com sucesso' });
  } catch (error) {
    res.status(400).json({ message: 'ID inválido' });
  }
});
