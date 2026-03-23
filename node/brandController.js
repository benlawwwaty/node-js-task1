const Brand = require('../models/Brand');
const slugify = require('slugify');

exports.createBrand = async (req, res) => {
  try {
    const { name, image } = req.body;

    const slug = slugify(name, { lower: true, strict: true });

    const brand = await Brand.create({ name, slug, image });

    res.status(201).json({
      status: 'success',
      data: brand,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ status: 'fail', message: 'Brand name already exists' });
    }
    res.status(500).json({ status: 'error', message: err.message });
  }
};

exports.getAllBrands = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const sortBy = req.query.sortBy || 'createdAt';
    const search = req.query.search || '';

    const filter = search
      ? { name: { $regex: search, $options: 'i' } }
      : {};

    const total = await Brand.countDocuments(filter);
    const brands = await Brand.find(filter)
      .sort({ [sortBy]: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      status: 'success',
      total,
      page,
      pages: Math.ceil(total / limit),
      data: brands,
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};

exports.getBrand = async (req, res) => {
  try {
    const { idOrSlug } = req.params;

    const isObjectId = idOrSlug.match(/^[0-9a-fA-F]{24}$/);
    const brand = isObjectId
      ? await Brand.findById(idOrSlug)
      : await Brand.findOne({ slug: idOrSlug });

    if (!brand) {
      return res.status(404).json({ status: 'fail', message: 'Brand not found' });
    }

    res.status(200).json({ status: 'success', data: brand });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};

exports.updateBrand = async (req, res) => {
  try {
    const { name, image } = req.body;
    const updates = { image };

    if (name) {
      updates.name = name;
      updates.slug = slugify(name, { lower: true, strict: true });
    }

    const brand = await Brand.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!brand) {
      return res.status(404).json({ status: 'fail', message: 'Brand not found' });
    }

    res.status(200).json({ status: 'success', data: brand });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ status: 'fail', message: 'Brand name already exists' });
    }
    res.status(500).json({ status: 'error', message: err.message });
  }
};

exports.deleteBrand = async (req, res) => {
  try {
    const brand = await Brand.findByIdAndDelete(req.params.id);

    if (!brand) {
      return res.status(404).json({ status: 'fail', message: 'Brand not found' });
    }

    res.status(200).json({ status: 'success', message: 'Brand deleted successfully' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};
