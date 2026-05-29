const express = require('express');
const Sale = require('../models/Sale');
const Customer = require('../models/Customer');
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/daily', auth, async (req, res) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const sales = await Sale.find({ salesDate: { $gte: start, $lte: end } }).sort({ salesDate: -1 });
    const totalRevenue = sales.reduce((sum, s) => sum + s.totalAmountPaid, 0);
    const totalTransactions = sales.length;

    res.json({ sales, totalRevenue, totalTransactions, period: 'Daily' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/weekly', auth, async (req, res) => {
  try {
    const now = new Date();
    const start = new Date(now);
    start.setDate(now.getDate() - now.getDay());
    start.setHours(0, 0, 0, 0);
    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const sales = await Sale.find({ salesDate: { $gte: start, $lte: end } }).sort({ salesDate: -1 });
    const totalRevenue = sales.reduce((sum, s) => sum + s.totalAmountPaid, 0);
    const totalTransactions = sales.length;

    res.json({ sales, totalRevenue, totalTransactions, period: 'Weekly' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/monthly', auth, async (req, res) => {
  try {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    start.setHours(0, 0, 0, 0);
    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const sales = await Sale.find({ salesDate: { $gte: start, $lte: end } }).sort({ salesDate: -1 });
    const totalRevenue = sales.reduce((sum, s) => sum + s.totalAmountPaid, 0);
    const totalTransactions = sales.length;

    res.json({ sales, totalRevenue, totalTransactions, period: 'Monthly' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/all', auth, async (req, res) => {
  try {
    const customers = await Customer.countDocuments();
    const products = await Product.countDocuments();
    const sales = await Sale.countDocuments();
    const totalRevenueArr = await Sale.aggregate([
      { $group: { _id: null, total: { $sum: '$totalAmountPaid' } } }
    ]);
    const totalRevenue = totalRevenueArr.length > 0 ? totalRevenueArr[0].total : 0;

    res.json({ totalCustomers: customers, totalProducts: products, totalSales: sales, totalRevenue });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
