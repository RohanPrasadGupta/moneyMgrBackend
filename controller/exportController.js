const Data = require("../models/dataModel");
const Notes = require("../models/notesModel");
const Category = require("../models/categoryModel");
const Currency = require("../models/currencyModel");

/**
 * GET /api/export — every transaction, note, category and currency, as stored (no Redis cache, no paging).
 * The frontend combines this with stock_analysis_backend's /api/export into one backup file
 * that MoneyMgr v2 can import ("Import → Restore from old app").
 */
exports.exportAll = async (req, res) => {
  try {
    const [transactions, notes, categories, currencies] = await Promise.all([
      Data.find().sort({ date: 1 }).lean(),
      Notes.find().sort({ date: 1 }).lean(),
      Category.find().sort({ categoryType: 1, name: 1 }).lean(),
      Currency.find().sort({ code: 1 }).lean(),
    ]);
    console.log("[export] exported", { transactions: transactions.length, notes: notes.length, categories: categories.length, currencies: currencies.length });
    res.set("Cache-Control", "no-store");
    res.status(200).json({
      message: "success",
      data: { exportedAt: new Date().toISOString(), transactions, notes, categories, currencies },
    });
  } catch (error) {
    console.error("[export] failed: ", error.message);
    res.status(500).json({ message: "Failed to export data.", errMsg: error.message });
  }
};
