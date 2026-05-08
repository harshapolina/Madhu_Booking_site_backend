const Expert = require('../models/Expert');
const asyncHandler = require('../middleware/asyncHandler');

const getExperts = asyncHandler(async (req, res) => {
  const pageSize = 10;
  const page = Number(req.query.page) || 1;

  const keyword = req.query.search
    ? {
        name: {
          $regex: req.query.search,
          $options: 'i',
        },
      }
    : {};

  const category = req.query.category
    ? {
        category: req.query.category,
      }
    : {};

  const query = { ...keyword, ...category };

  const count = await Expert.countDocuments(query);
  const experts = await Expert.find(query)
    .limit(pageSize)
    .skip(pageSize * (page - 1));

  res.json({ experts, page, pages: Math.ceil(count / pageSize) });
});

const getExpertById = asyncHandler(async (req, res) => {
  const expert = await Expert.findById(req.params.id);

  if (expert) {
    res.json(expert);
  } else {
    res.status(404);
    throw new Error('Expert not found');
  }
});

module.exports = { getExperts, getExpertById };
