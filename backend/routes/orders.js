const express = require('express');
const db = require('../database');
const auth = require('../middleware/auth');
const router = express.Router();

// Create a new order
router.post('/', auth, (req, res) => {
  try {
    const { orderType, amountUsdt, amountCash, rate, location, notes } = req.body;
    const userId = req.userId;

    if (!orderType || !amountUsdt || !amountCash || !rate) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!['BUY', 'SELL'].includes(orderType)) {
      return res.status(400).json({ error: 'Invalid order type' });
    }

    db.run(
      `INSERT INTO orders (user_id, order_type, amount_usdt, amount_cash, rate, location, notes, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'PENDING')`,
      [userId, orderType, amountUsdt, amountCash, rate, location || null, notes || null],
      function(err) {
        if (err) {
          console.error(err);
          return res.status(500).json({ error: 'Error creating order' });
        }

        res.status(201).json({
          message: 'Order created successfully',
          orderId: this.lastID
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all orders (marketplace)
router.get('/', auth, (req, res) => {
  try {
    const { type, status } = req.query;
    let query = `
      SELECT o.*, u.name as user_name, u.phone as user_phone, u.email as user_email
      FROM orders o
      JOIN users u ON o.user_id = u.id
      WHERE 1=1
    `;
    const params = [];

    if (type && ['BUY', 'SELL'].includes(type)) {
      query += ' AND o.order_type = ?';
      params.push(type);
    }

    if (status) {
      query += ' AND o.status = ?';
      params.push(status);
    }

    query += ' ORDER BY o.created_at DESC';

    db.all(query, params, (err, orders) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Error fetching orders' });
      }

      res.json({ orders });
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user's own orders
router.get('/my-orders', auth, (req, res) => {
  try {
    const userId = req.userId;

    db.all(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [userId],
      (err, orders) => {
        if (err) {
          return res.status(500).json({ error: 'Error fetching orders' });
        }

        res.json({ orders });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get specific order details
router.get('/:id', auth, (req, res) => {
  try {
    const orderId = req.params.id;

    db.get(
      `SELECT o.*, u.name as user_name, u.phone as user_phone, u.email as user_email, u.wallet_address
       FROM orders o
       JOIN users u ON o.user_id = u.id
       WHERE o.id = ?`,
      [orderId],
      (err, order) => {
        if (err) {
          return res.status(500).json({ error: 'Error fetching order' });
        }

        if (!order) {
          return res.status(404).json({ error: 'Order not found' });
        }

        res.json({ order });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update order status
router.patch('/:id/status', auth, (req, res) => {
  try {
    const orderId = req.params.id;
    const { status } = req.body;
    const userId = req.userId;

    const validStatuses = ['PENDING', 'ACCEPTED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    // Check if user owns the order
    db.get('SELECT * FROM orders WHERE id = ?', [orderId], (err, order) => {
      if (err) {
        return res.status(500).json({ error: 'Error fetching order' });
      }

      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      if (order.user_id !== userId) {
        return res.status(403).json({ error: 'Not authorized to update this order' });
      }

      db.run(
        'UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [status, orderId],
        (err) => {
          if (err) {
            return res.status(500).json({ error: 'Error updating order' });
          }

          res.json({ message: 'Order status updated successfully' });
        }
      );
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Accept/Match with an order
router.post('/:id/accept', auth, (req, res) => {
  try {
    const orderId = req.params.id;
    const userId = req.userId;

    // Check if order exists and is not owned by the current user
    db.get('SELECT * FROM orders WHERE id = ?', [orderId], (err, order) => {
      if (err) {
        return res.status(500).json({ error: 'Error fetching order' });
      }

      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      if (order.user_id === userId) {
        return res.status(400).json({ error: 'Cannot accept your own order' });
      }

      if (order.status !== 'PENDING') {
        return res.status(400).json({ error: 'Order is not available' });
      }

      // Create a match
      db.run(
        'INSERT INTO order_matches (order_id, matched_user_id, status) VALUES (?, ?, ?)',
        [orderId, userId, 'ACCEPTED'],
        function(err) {
          if (err) {
            return res.status(500).json({ error: 'Error accepting order' });
          }

          // Update order status
          db.run(
            'UPDATE orders SET status = ? WHERE id = ?',
            ['ACCEPTED', orderId],
            (err) => {
              if (err) {
                return res.status(500).json({ error: 'Error updating order' });
              }

              res.json({ 
                message: 'Order accepted successfully',
                matchId: this.lastID
              });
            }
          );
        }
      );
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete order
router.delete('/:id', auth, (req, res) => {
  try {
    const orderId = req.params.id;
    const userId = req.userId;

    db.get('SELECT * FROM orders WHERE id = ?', [orderId], (err, order) => {
      if (err) {
        return res.status(500).json({ error: 'Error fetching order' });
      }

      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      if (order.user_id !== userId) {
        return res.status(403).json({ error: 'Not authorized to delete this order' });
      }

      db.run('DELETE FROM orders WHERE id = ?', [orderId], (err) => {
        if (err) {
          return res.status(500).json({ error: 'Error deleting order' });
        }

        res.json({ message: 'Order deleted successfully' });
      });
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

