const express = require('express');
const db = require('../db');

const router = express.Router();

// Auth middleware — all item routes require login
function requireAuth(req, res, next) {
  if (!req.session.user) {
    return res.redirect('/login');
  }
  next();
}

router.use(requireAuth);

// List items for logged-in user
router.get('/', async (req, res) => {
  try {
    const [items] = await db.query(
      'SELECT * FROM items WHERE user_id = ? ORDER BY updated_at DESC',
      [req.session.user.id]
    );
    res.render('items/index', { items });
  } catch (err) {
    console.error('List items error:', err);
    res.render('items/index', { items: [] });
  }
});

// New item form
router.get('/new', (req, res) => {
  res.render('items/new', { error: null });
});

// Create item
router.post('/', async (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.render('items/new', { error: 'Title is required.' });
  }

  try {
    await db.query(
      'INSERT INTO items (title, description, user_id) VALUES (?, ?, ?)',
      [title, description || '', req.session.user.id]
    );
    res.redirect('/items');
  } catch (err) {
    console.error('Create item error:', err);
    res.render('items/new', { error: 'Something went wrong. Please try again.' });
  }
});

// Edit item form
router.get('/:id/edit', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM items WHERE id = ? AND user_id = ?',
      [req.params.id, req.session.user.id]
    );
    if (rows.length === 0) {
      return res.redirect('/items');
    }
    res.render('items/edit', { item: rows[0], error: null });
  } catch (err) {
    console.error('Edit form error:', err);
    res.redirect('/items');
  }
});

// Update item
router.post('/:id', async (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    try {
      const [rows] = await db.query(
        'SELECT * FROM items WHERE id = ? AND user_id = ?',
        [req.params.id, req.session.user.id]
      );
      return res.render('items/edit', {
        item: rows[0] || { id: req.params.id, title: '', description: '' },
        error: 'Title is required.'
      });
    } catch (err) {
      return res.redirect('/items');
    }
  }

  try {
    await db.query(
      'UPDATE items SET title = ?, description = ? WHERE id = ? AND user_id = ?',
      [title, description || '', req.params.id, req.session.user.id]
    );
    res.redirect('/items');
  } catch (err) {
    console.error('Update item error:', err);
    res.redirect('/items');
  }
});

// Delete item
router.post('/:id/delete', async (req, res) => {
  try {
    await db.query(
      'DELETE FROM items WHERE id = ? AND user_id = ?',
      [req.params.id, req.session.user.id]
    );
    res.redirect('/items');
  } catch (err) {
    console.error('Delete item error:', err);
    res.redirect('/items');
  }
});

module.exports = router;
