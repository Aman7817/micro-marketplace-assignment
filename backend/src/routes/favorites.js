const express = require('express');
const { body, param, validationResult } = require('express-validator');
const Favorite = require('../models/Favorite');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Validation middleware
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// @route   GET /api/favorites
// @desc    Get user's favorite products
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [favorites, totalCount] = await Promise.all([
      Favorite.find({ user: req.user._id })
        .populate({
          path: 'product',
          populate: {
            path: 'seller',
            select: 'name email avatar'
          }
        })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Favorite.countDocuments({ user: req.user._id })
    ]);

    // Filter out favorites where product might have been deleted
    const validFavorites = favorites.filter(fav => fav.product !== null);
    const products = validFavorites.map(fav => ({
      ...fav.product.toObject(),
      favoritedAt: fav.createdAt
    }));

    const totalPages = Math.ceil(totalCount / limit);

    res.json({
      success: true,
      data: {
        products,
        pagination: {
          currentPage: page,
          totalPages,
          totalCount,
          limit
        }
      }
    });
  } catch (error) {
    console.error('Get favorites error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching favorites'
    });
  }
});

// @route   POST /api/favorites
// @desc    Add product to favorites
// @access  Private
router.post(
  '/',
  protect,
  [
    body('productId')
      .isMongoId()
      .withMessage('Invalid product ID'),
    handleValidationErrors
  ],
  async (req, res) => {
    try {
      const { productId } = req.body;

      // Check if product exists
      const product = await Product.findById(productId);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found'
        });
      }

      // Check if already favorited
      const existingFavorite = await Favorite.findOne({
        user: req.user._id,
        product: productId
      });

      if (existingFavorite) {
        return res.status(400).json({
          success: false,
          message: 'Product is already in favorites'
        });
      }

      // Create favorite
      const favorite = await Favorite.create({
        user: req.user._id,
        product: productId
      });

      await favorite.populate({
        path: 'product',
        populate: {
          path: 'seller',
          select: 'name email avatar'
        }
      });

      res.status(201).json({
        success: true,
        message: 'Product added to favorites',
        data: { favorite }
      });
    } catch (error) {
      console.error('Add favorite error:', error);
      res.status(500).json({
        success: false,
        message: 'Server error while adding favorite'
      });
    }
  }
);

// @route   DELETE /api/favorites/:productId
// @desc    Remove product from favorites
// @access  Private
router.delete(
  '/:productId',
  protect,
  [
    param('productId')
      .isMongoId()
      .withMessage('Invalid product ID'),
    handleValidationErrors
  ],
  async (req, res) => {
    try {
      const { productId } = req.params;

      const favorite = await Favorite.findOne({
        user: req.user._id,
        product: productId
      });

      if (!favorite) {
        return res.status(404).json({
          success: false,
          message: 'Favorite not found'
        });
      }

      await Favorite.findByIdAndDelete(favorite._id);

      res.json({
        success: true,
        message: 'Product removed from favorites'
      });
    } catch (error) {
      console.error('Remove favorite error:', error);
      res.status(500).json({
        success: false,
        message: 'Server error while removing favorite'
      });
    }
  }
);

// @route   GET /api/favorites/check/:productId
// @desc    Check if product is in user's favorites
// @access  Private
router.get(
  '/check/:productId',
  protect,
  [
    param('productId')
      .isMongoId()
      .withMessage('Invalid product ID'),
    handleValidationErrors
  ],
  async (req, res) => {
    try {
      const { productId } = req.params;

      const favorite = await Favorite.findOne({
        user: req.user._id,
        product: productId
      });

      res.json({
        success: true,
        data: {
          isFavorite: !!favorite
        }
      });
    } catch (error) {
      console.error('Check favorite error:', error);
      res.status(500).json({
        success: false,
        message: 'Server error while checking favorite'
      });
    }
  }
);

module.exports = router;
