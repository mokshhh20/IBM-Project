// controllers/expense.js
const connectDB = require('../db/db');

const DB_NAME = process.env.CLOUDANT_DB;

exports.addExpense = async (req, res) => {
  const { title, amount, category, description, date } = req.body;

  // Keep the same validations
  if (!title || !category || !description || !date) {
    return res.status(400).json({ message: 'All fields are required!' });
  }
  if (amount <= 0 || !amount === 'number') {
    return res.status(400).json({ message: 'Amount must be a positive number!' });
  }

  try {
    const cloudant = await connectDB();

    const doc = {
      type: 'expense',
      title,
      amount,
      category,
      description,
      date,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const result = await cloudant.postDocument({
      db: DB_NAME,
      document: doc,
    });

    console.log('Saved expense doc to Cloudant:', {
      id: result.result.id,
      rev: result.result.rev,
    });

    return res.status(200).json({ message: 'Expense Added' });
  } catch (error) {
    console.error('Error adding expense to Cloudant:', error);
    return res.status(500).json({ message: 'Server Error' });
  }
};

exports.getExpense = async (req, res) => {
  try {
    const cloudant = await connectDB();

    const result = await cloudant.postAllDocs({
      db: DB_NAME,
      includeDocs: true,
    });

    // Extract docs, filter only expenses
    const expenses = result.result.rows
      .map((row) => row.doc)
      .filter((doc) => doc && doc.type === 'expense')
      .sort(
        (a, b) =>
          new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date)
      );

    // Cloudant docs already have _id / _rev which your frontend can use like Mongo's _id
    return res.status(200).json(expenses);
  } catch (error) {
    console.error('Error getting expenses from Cloudant:', error);
    return res.status(500).json({ message: 'Server Error' });
  }
};

exports.deleteExpense = async (req, res) => {
  const { id } = req.params;

  try {
    const cloudant = await connectDB();

    // Need _rev to delete in Cloudant
    const doc = await cloudant.getDocument({
      db: DB_NAME,
      docId: id,
    });

    await cloudant.deleteDocument({
      db: DB_NAME,
      docId: id,
      rev: doc.result._rev,
    });

    return res.status(200).json({ message: 'Expense Deleted' });
  } catch (err) {
    console.error('Error deleting expense from Cloudant:', err);
    return res.status(500).json({ message: 'Server Error' });
  }
};
