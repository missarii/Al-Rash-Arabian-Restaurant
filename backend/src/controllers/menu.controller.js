const MenuItem = require('../models/MenuItem');

exports.getMenu = async (req, res) => {
  try {
    const items = await MenuItem.find({ isAvailable: true });
    
    // For initial development, if no items exist, return some mock data
    if (items.length === 0) {
      return res.status(200).json([
        {
          _id: '1',
          name: 'Classic Shawarma',
          description: 'Delicious chicken shawarma with garlic sauce',
          price: 5.99,
          category: 'Shawarma',
          imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800',
          featured: true
        },
        {
          _id: '2',
          name: 'Lamb Kebab Plate',
          description: 'Tender lamb kebabs served with rice and salad',
          price: 12.99,
          category: 'Kebabs',
          imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
          featured: true
        }
      ]);
    }

    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching menu', error: error.message });
  }
};

exports.getMenuItemById = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching menu item', error: error.message });
  }
};
