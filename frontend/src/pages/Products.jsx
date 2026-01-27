import React from 'react';
import { ShoppingBag, Star, Heart } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const Products = () => {
  const categories = [
    { name: 'Hair Care', count: 24 },
    { name: 'Skin Care', count: 18 },
    { name: 'Makeup', count: 32 },
    { name: 'Nail Care', count: 15 },
    { name: 'Tools & Accessories', count: 12 },
  ];

  const products = [
    {
      name: 'Premium Hair Serum',
      category: 'Hair Care',
      price: '$49.99',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDB8fHx8MTc2OTU0MzkxMHww&ixlib=rb-4.1.0&q=85',
      bestseller: true,
      description: 'Nourishing serum for smooth, shiny hair',
    },
    {
      name: 'Luxury Face Cream',
      category: 'Skin Care',
      price: '$89.99',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1637777277435-3c44f82fd0c9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwyfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDB8fHx8MTc2OTU0MzkxMHww&ixlib=rb-4.1.0&q=85',
      bestseller: false,
      description: 'Anti-aging cream with natural ingredients',
    },
    {
      name: 'Matte Lipstick Collection',
      category: 'Makeup',
      price: '$34.99',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1746723378067-83a345ff3160?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwzfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDB8fHx8MTc2OTU0MzkxMHww&ixlib=rb-4.1.0&q=85',
      bestseller: true,
      description: 'Long-lasting matte finish in 12 shades',
    },
    {
      name: 'Gel Polish Set',
      category: 'Nail Care',
      price: '$39.99',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1696835196034-cf22e2b72736?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
      bestseller: false,
      description: 'Professional gel polish kit with LED lamp',
    },
    {
      name: 'Professional Brush Set',
      category: 'Tools & Accessories',
      price: '$79.99',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1659036354224-48dd0a9a6b86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwyfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
      bestseller: true,
      description: '15-piece professional makeup brush set',
    },
    {
      name: 'Hydrating Hair Mask',
      category: 'Hair Care',
      price: '$44.99',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1762745103094-6760fab8eb50?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwzfHxoYWlyJTIwc3R5bGluZyUyMHNhbG9ufGVufDB8fHx8MTc2OTU0NDAwNXww&ixlib=rb-4.1.0&q=85',
      bestseller: false,
      description: 'Deep conditioning treatment for all hair types',
    },
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section
        className="relative h-96 flex items-center justify-center"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/853427/pexels-photo-853427.jpeg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <ShoppingBag className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Discover premium beauty products carefully selected for exceptional results
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-container bg-gray-50">
        <h2 className="text-4xl font-light tracking-wide text-center mb-12">Shop by Category</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category, index) => (
            <Button
              key={index}
              variant="outline"
              size="lg"
              className="hover:bg-gradient-to-r hover:from-amber-700 hover:to-amber-600 hover:text-white hover:border-transparent transition-all"
            >
              {category.name} ({category.count})
            </Button>
          ))}
        </div>
      </section>

      {/* Products Section */}
      <section className="section-container">
        <h2 className="section-title">Featured Products</h2>
        <p className="section-subtitle">
          Premium beauty products trusted by professionals
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card key={index} className="card-hover overflow-hidden border-0 shadow-xl relative group">
              {product.bestseller && (
                <Badge className="absolute top-4 left-4 z-10 bg-gradient-to-r from-amber-700 to-amber-600">
                  Bestseller
                </Badge>
              )}
              <button className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity shadow-xl hover:bg-pink-50">
                <Heart className="w-5 h-5 text-amber-700" />
              </button>
              <div className="h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <CardContent className="p-6">
                <Badge variant="outline" className="mb-3">
                  {product.category}
                </Badge>
                <h3 className="text-xl font-light tracking-wide mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                <div className="flex items-center space-x-1 mb-4">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-light tracking-wide">{product.rating}</span>
                  <span className="text-sm text-gray-500">(124 reviews)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-light tracking-wide text-amber-700">{product.price}</span>
                  <Button className="bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700">
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gradient-to-r from-amber-700 to-amber-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <ShoppingBag className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-light tracking-wide mb-2">Free Shipping</h3>
              <p className="opacity-90">On orders over $100</p>
            </div>
            <div>
              <Star className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-light tracking-wide mb-2">Premium Quality</h3>
              <p className="opacity-90">Carefully selected products</p>
            </div>
            <div>
              <Heart className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-light tracking-wide mb-2">30-Day Returns</h3>
              <p className="opacity-90">100% satisfaction guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-container bg-gray-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-light tracking-wide mb-4">Stay Updated</h2>
          <p className="text-gray-600 mb-8">
            Subscribe to our newsletter for exclusive offers and new product launches
          </p>
          <div className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-700"
            />
            <Button className="bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700 px-8">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
