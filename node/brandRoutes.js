const express = require('express');
const router = express.Router();
const {
  createBrand,
  getAllBrands,
  getBrand,
  updateBrand,
  deleteBrand,
} = require('../controllers/brandController');

router.route('/')
  .get(getAllBrands)
  .post(createBrand);

router.route('/:idOrSlug')
  .get(getBrand);

router.route('/:id')
  .put(updateBrand)
  .delete(deleteBrand);

module.exports = router;
