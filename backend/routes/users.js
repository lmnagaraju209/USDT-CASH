const express = require('express');
const db = require('../database');
const auth = require('../middleware/auth');
const router = express.Router();

// Get current user profile
router.get('/me', auth, (req, res) => {
  try {
    const userId = req.userId;

    db.get(
      'SELECT id, name, email, phone, wallet_address, created_at FROM users WHERE id = ?',
      [userId],
      (err, user) => {
        if (err) {
          return res.status(500).json({ error: 'Error fetching user' });
        }

        if (!user) {
          return res.status(404).json({ error: 'User not found' });
        }

        res.json({ user });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update user profile
router.patch('/me', auth, (req, res) => {
  try {
    const userId = req.userId;
    const { name, phone, walletAddress } = req.body;

    const updates = [];
    const params = [];

    if (name) {
      updates.push('name = ?');
      params.push(name);
    }
    if (phone) {
      updates.push('phone = ?');
      params.push(phone);
    }
    if (walletAddress !== undefined) {
      updates.push('wallet_address = ?');
      params.push(walletAddress);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    params.push(userId);

    db.run(
      `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
      params,
      (err) => {
        if (err) {
          return res.status(500).json({ error: 'Error updating user' });
        }

        res.json({ message: 'Profile updated successfully' });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

