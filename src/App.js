import React, { useState, useEffect } from 'react';
import Cart from './Cart'; 
import './App.css';
import { ShoppingCart, Heart, User, Search, ChevronLeft, ChevronRight, X, Plus, Minus, Eye, CheckCircle } from 'lucide-react'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import logo from './assets/Logo.png';
import footerlogo from './assets/footer-Logo.png';
import applelogo from './assets/apple.png';
import playlogo from './assets/play.png';
import { IoIosArrowRoundBack } from "react-icons/io";
import { IoIosArrowRoundForward } from "react-icons/io";
import {
  faTwitter,
  faFacebook,
  faPinterestP,
  faYoutube,
  faReddit,
  faInstagram,
} from '@fortawesome/free-brands-svg-icons';
import {
  faArrowsRotate,
} from '@fortawesome/free-solid-svg-icons';
import { LuMapPin, LuHeadphones, LuInfo } from "react-icons/lu";
import { RiArrowDropDownLine } from "react-icons/ri";

const socialMediaIcons = [
  { name: 'Twitter', icon: faTwitter },
  { name: 'Facebook', icon: faFacebook },
  { name: 'Pinterest', icon: faPinterestP },
  { name: 'Reddit', icon: faReddit },
  { name: 'YouTube', icon: faYoutube },
  { name: 'Instagram', icon: faInstagram }
];

const API_BASE = 'https://dummyjson.com';

const EcommerceWebsite = () => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('ecommerce_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showCart, setShowCart] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [notification, setNotification] = useState(null);

  // API States
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('home'); 
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [categoryImages, setCategoryImages] = useState({});

  useEffect(() => {
    localStorage.setItem('ecommerce_cart', JSON.stringify(cart));
  }, [cart]);

  const showNotificationMsg = (message) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const carouselItems = [
    {
      title: 'THE BEST PLACE TO SHOP',
      subtitle: 'Amazing Products',
      description: 'Save up to 50% on select items. Discover great deals today!',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800',
      price: '$299'
    },
    {
      title: 'PREMIUM QUALITY',
      subtitle: 'Top Brands',
      description: 'Shop from the best brands with up to 40% discount.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      price: '$599'
    },
    {
      title: 'FASHION & LIFESTYLE',
      subtitle: 'Trending Now',
      description: 'Experience the latest trends in fashion and accessories.',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800',
      price: '$199'
    }
  ];

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/products?limit=100`);
      const data = await response.json();
      setProducts(data.products);
      setFilteredProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryName = (slug) => {
    const cat = categories.find(c => c.slug === slug);
    return cat ? cat.name : slug;
  };

  const fetchProductsByCategory = async (categoryObj) => {
    try {
      const slug = categoryObj.slug;
      setLoading(true);
      const response = await fetch(`${API_BASE}/products/category/${slug}?limit=100`);
      const data = await response.json();
      setFilteredProducts(data.products);
      setSelectedCategory(slug);
      setCurrentView('category');
      setShowCategoryDropdown(false);
    } catch (error) {
      console.error('Error fetching category products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredProducts(products);
      setCurrentView('home');
      return;
    }

    const filtered = products.filter(product =>
      product.title.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredProducts(filtered);
    setCurrentView('search');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedCategory('');
    setSearchQuery('');
    setFilteredProducts(products);
  };

  const handleBrowseAll = () => {
    setCurrentView('all');
    setFilteredProducts(products);
    setSelectedCategory('');
    setSearchQuery('');
  };

  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
    showNotificationMsg("Item added successfully");
  };

  const updateQuantity = (productId, change) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
    showNotificationMsg("Item removed successfully");
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.length; 
  };

  const getCategoryIcon = (slug) => {
    const icons = {
      'smartphones': '📱', 'laptops': '💻', 'fragrances': '🧴', 'skincare': '🧴', 'groceries': '🛒',
      'home-decoration': '🏠', 'furniture': '🛋️', 'tops': '👕', 'womens-dresses': '👗', 'womens-shoes': '👠',
      'mens-shirts': '👔', 'mens-shoes': '👞', 'mens-watches': '⌚', 'womens-watches': '⌚', 'eyewear': '👓',
      'sunglasses': '🕶️', 'music': '🎵', 'books': '📚', 'stationery': '📝', 'sports': '⚽', 'bags': '👜',
      'lighting': '💡', 'bedding': '🛏️', 'wall-art': '🖼️', 'home-decor': '🏠', 'kitchen': '🍳',
      'automotive': '🚗', 'accessories': '💍', 'toys': '🧸', 'clothing': '👚', 'jewelry': '💍',
      'electronics': '💻', 'jewelery': '💍', "men's clothing": '👔', "women's clothing": '👗', 'beauty': '💄',
      'kitchen-accessories': '🍴', 'mobile-accessories': '📱', 'motorcycle': '🏍️', 'sports-accessories': '⚽',
      'tablets': '💻', 'vehicle': '🚗', 'womens-bags': '👜', 'womens-jewellery': '💍'
    };
    return icons[slug] || '🛍️';
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE}/products/categories`);
      const data = await response.json();
      setCategories(data);

      const imagePromises = data.map(cat =>
        fetch(`${API_BASE}/products/category/${cat.slug}?limit=1`)
          .then(res => res.json())
          .then(productData => {
            if (productData.products && productData.products.length > 0) {
              return { slug: cat.slug, image: productData.products[0].thumbnail };
            }
            return { slug: cat.slug, image: null };
          })
          .catch(err => {
            console.error(`Failed to fetch image for ${cat.slug}`, err);
            return { slug: cat.slug, image: null };
          })
      );

      const results = await Promise.all(imagePromises);
      const newImageMap = {};
      results.forEach(item => {
        if (item.image) {
          newImageMap[item.slug] = item.image;
        }
      });
      setCategoryImages(newImageMap);

    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const formatProductForDisplay = (product) => {
    const discountPercentage = product.discountPercentage || 0;
    const originalPrice = discountPercentage > 0 ? Math.round((product.price * 100) / (100 - discountPercentage)) / 100 : product.price * 1.2;
    const discount = discountPercentage > 0 ? `-${discountPercentage}% OFF` : '-20% OFF';
    return {
      ...product,
      rating: product.rating || 4.0,
      reviews: product.reviews?.length || 0,
      originalPrice,
      discount,
      soldOut: product.stock <= 0
    };
  };

  const sortedByLength = [...products].sort((a, b) => {
    const nameA = a.brand ? `${a.brand} ${a.title}` : a.title;
    const nameB = b.brand ? `${b.brand} ${b.title}` : b.title;
    return nameB.length - nameA.length;
  });

  const flashSaleProducts = sortedByLength.slice(9, 12);
  const bestSellerProducts = sortedByLength.slice(12, 15);
  const topRatedProducts = sortedByLength.slice(15, 18);
  const newArrivalProducts = sortedByLength.slice(18, 21);

  const renderProductColumn = (title, items) => (
    <div className="flex flex-col gap-6">
      <h3 className="font-semibold text-base uppercase text-gray-900 mb-2">{title}</h3>
      <div className="flex flex-col gap-4">
        {items.map((product) => (
          <div
            key={product.id}
            className="flex gap-3 p-3 border border-gray-100 rounded-sm hover:border-gray-200 hover:shadow-sm transition-all bg-white cursor-pointer group"
            onClick={() => setSelectedProduct(formatProductForDisplay(product))}
          >
            <div className="w-20 h-20 flex-shrink-0 bg-white border border-white rounded-sm p-1 flex items-center justify-center">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="flex flex-col justify-center w-full">
              <h4 className="text-sm text-gray-900 font-normal leading-tight line-clamp-2 mb-2 group-hover:text-[#FA8232] transition-colors">
                {product.brand ? `${product.brand} ${product.title}` : product.title}
              </h4>
              <span className="text-[#2DA5F3] font-semibold text-sm">
                ${product.price.toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white relative">
      
      {/* NOTIFICATION */}
      {notification && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 z-[9999] flex items-center gap-3 px-6 py-4 rounded shadow-2xl bg-[#2DB224] text-white animate-bounce-in">
          <CheckCircle size={24} />
          <span className="font-medium text-lg">{notification}</span>
        </div>
      )}

      {/* Black Friday Banner */}
      {showBanner && currentView !== 'cart' && (
        <div className="bg-[#191C1F] text-white py-4 text-sm relative">
          <div className="max-w-7xl mx-auto px-10 flex items-center justify-between">
            <div className="flex items-center">
              <span className="bg-[#F3DE6D] text-black px-4 py-1 mr-2 font-semibold text-lg cursor-default" style={{ transform: 'rotate(-3deg)' }}>
                Black
              </span>
              <span className="font-semibold cursor-default text-lg">Friday</span>
            </div>
            <div className="flex items-center text-base">
              <span>Up to</span>
              <span className="text-[#EBC80C] text-3xl font-medium ml-2 cursor-default"> 59% </span>
              <span className="text-white ml-2 cursor-default text-base"> OFF</span>
            </div>
            <button className="bg-[#EBC80C] text-black px-4 py-1 rounded-sm font-semibold hover:bg-[#ffdb12] hover:scale-105 transition-transform duration-200 scale-90 cursor-pointer text-lg">
              SHOP NOW →
            </button>
            <button onClick={() => setShowBanner(false)} className="absolute right-10 top-1/2 -translate-y-1/2 text-white hover:text-red-500 bg-[#303639] px-2 py-1">
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Top Bar */}
      {currentView !== 'cart' && (
        <div className="bg-[#1B6392] border-b border-gray-400 border-opacity-70 text-white py-4 px-10 text-sm">
          <div className="max-w-7xl mx-auto px-10 flex justify-between items-center">
            <span>Welcome to Clicon online eCommerce store.</span>
            <div className="flex items-center gap-4">
              <span>Follow us:</span>
              <div className="flex gap-2">
                {socialMediaIcons.map(social => (
                  <a key={social.name} href="#" className="hover:text-yellow-400">
                    <FontAwesomeIcon icon={social.icon} />
                  </a>
                ))}
              </div>
              <select className="bg-transparent border-none text-white"><option>Eng</option></select>
              <select className="bg-transparent border-none text-white"><option>USD</option></select>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-[#1B6392] border-gray-600 text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-10 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={handleBackToHome}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src={logo} alt="Company Logo" />
                </div>
              </div>
            </div>

            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for anything..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-sm text-black focus:outline-none focus:border-blue-500"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded text-black">
                  <Search size={20} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <button 
                className="relative hover:text-yellow-400" 
                onClick={() => {
                  setCurrentView('cart');
                  window.scrollTo(0,0);
                }}
              >
                <ShoppingCart size={24} />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-white text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {getTotalItems()}
                  </span>
                )}
              </button>
              <button className="hover:text-yellow-400"><Heart size={30} /></button>
              <button className="hover:text-yellow-400"><User size={30} /></button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="border-b border-gray-200">
        <nav className="max-w-7xl mx-auto px-10 py-3 flex items-center justify-center gap-8 text-sm text-gray-500">
          <div className="relative">
            <button
              className="flex items-center gap-2 bg-gray-100 px-4 py-2 border-b-2 border-transparent hover:border-blue-500 text-black font-light"
              onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
            >
              All Category <span className="text-2xl text-black"><RiArrowDropDownLine /></span>
            </button>
            {showCategoryDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-white shadow-lg rounded-lg border border-gray-200 z-50 min-w-[200px] max-h-60 overflow-y-auto">
                {categories.map(category => (
                  <button
                    key={category.slug}
                    onClick={() => fetchProductsByCategory(category)}
                    className="w-full text-left px-4 py-3 hover:bg-gray-100 flex items-center gap-3 capitalize border-b last:border-b-0"
                  >
                    <span className="text-xl">{getCategoryIcon(category.slug)}</span>
                    <span>{category.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <a href="#" className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-light">
            <LuMapPin className="text-gray-500 text-lg" /> Track Order
          </a>
          <a href="#" className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-light">
            <FontAwesomeIcon icon={faArrowsRotate} className="text-gray-500 text-base" /> Compare
          </a>
          <a href="#" className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-light">
            <LuHeadphones className="text-gray-500 text-lg" /> Customer Support
          </a>
          <a href="#" className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-light">
            <LuInfo className="text-gray-500 text-lg" /> Need Help
          </a>
        </nav>
      </div>

      {currentView === 'cart' ? (
        <Cart 
          cart={cart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          getTotalPrice={getTotalPrice}
          onBackToHome={handleBackToHome}
        />
      ) : (
        <>
          {/* Carousel */}
          {currentView === 'home' && (
            <div className="max-w-7xl mx-auto px-10 py-8">
              <div className="relative bg-gradient-to-r from-gray-900 to-gray-800 rounded-lg overflow-hidden h-96">
                <div className="absolute inset-y-0 w-full flex items-center justify-between px-4 z-10">
                  <button onClick={() => setCurrentSlide((prev) => (prev - 1 + carouselItems.length) % carouselItems.length)} className="bg-transparent p-2 rounded-full h-10 w-10 flex items-center justify-center transition duration-200">
                    <ChevronLeft size={30} className="text-white" />
                  </button>
                  <button onClick={() => setCurrentSlide((prev) => (prev + 1) % carouselItems.length)} className="bg-transparent p-2 rounded-full h-10 w-10 flex items-center justify-center transition duration-200">
                    <ChevronRight size={30} className="text-white" />
                  </button>
                </div>
                <div className="flex h-full">
                  {carouselItems.map((item, index) => (
                    <div key={index} className="min-w-full h-full flex items-center transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                      <div className="w-1/2 px-12 text-white">
                        <p className="text-yellow-400 text-sm font-semibold mb-2">{item.title}</p>
                        <h2 className="text-5xl font-bold mb-4">{item.subtitle}</h2>
                        <p className="text-gray-300 mb-6">{item.description}</p>
                        <button className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500">SHOP NOW →</button>
                      </div>
                      <div className="w-1/2 h-full flex items-center justify-center">
                        <img src={item.image} alt={item.subtitle} className="max-h-80 object-contain" />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                  {carouselItems.map((_, index) => (
                    <button key={index} onClick={() => setCurrentSlide(index)} className={`w-3 h-3 rounded-full transition-all cursor-pointer ${currentSlide === index ? 'bg-yellow-400 w-8' : 'bg-white bg-opacity-50'}`} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Page Title for Category/Search */}
          {currentView !== 'home' && (
            <div className="max-w-7xl mx-auto px-10 py-6">
              <div className="flex items-center justify-between">
                <div>
                  <button onClick={handleBackToHome} className="text-blue-600 hover:underline mb-2 flex items-center gap-2">← Back to Home</button>
                  <h1 className="text-3xl font-bold capitalize">
                    {currentView === 'all' ? 'All Products' : currentView === 'category' ? `${getCategoryName(selectedCategory)} Products` : `Search Results for "${searchQuery}"`}
                  </h1>
                  <p className="text-gray-600 mt-2">{filteredProducts.length} products found</p>
                </div>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="max-w-7xl mx-auto px-10 py-8">
            {currentView === 'home' && (
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                  <h2 className="text-2xl font-semibold">Best Deals</h2>
                  <span className="text-sm text-black">Deals ends in <span className="bg-[#F3DE6D] px-2 py-2 rounded-sm font-light ml-1">16d : 21h : 57m : 23s</span></span>
                </div>
                <button onClick={handleBrowseAll} className="text-[#2DA5F3] hover:underline flex items-center gap-2">Browse All Product →</button>
              </div>
            )}
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading products...</p>
                </div>
              </div>
            ) : (() => {
              let displayProducts;
              if (currentView === 'home') {
                displayProducts = sortedByLength.slice(0, 9);
              } else {
                displayProducts = filteredProducts;
              }

              return displayProducts.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-2xl text-gray-400 mb-4">No products found</p>
                  <button onClick={handleBackToHome} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Back to Home</button>
                </div>
              ) : (
                <div className={currentView === 'home' ? "grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-0" : "grid grid-cols-5 gap-0"}>
                  {displayProducts.map((product, index) => {
                    const displayProduct = formatProductForDisplay(product);
                    const isFeatured = currentView === 'home' && index === 0;
                    const isHot = currentView === 'home' && (index === 0 || index === 7);
                    const isSoldOut = currentView === 'home' && index === 1;
                    const hideDiscount = currentView === 'home' && [2, 4, 5, 6, 7].includes(index);
                    const cardClass = `bg-white relative group overflow-hidden ${isFeatured ? 'row-span-2 p-4 min-h-[500px]' : 'p-3 min-h-[280px]'}`;
                    const iconSize = isFeatured ? 20 : 16;
                    
                    return (
                      <div key={product.id} className={cardClass} style={{ border: '1px solid #E4E7E9' }}>
                        <div className={isFeatured ? "flex justify-center mb-4" : "relative flex justify-center mb-3 h-48 items-center group/image overflow-hidden"}>
                          <img 
                            src={product.thumbnail} 
                            alt={product.title} 
                            className={isFeatured ? "w-full h-85 object-contain" : "w-full h-full object-contain"} 
                          />
                          
                          {/* OVERLAY: non-featured items */}
                          {!isFeatured && (
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                                <button 
                                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:bg-[#FA8232] hover:text-white transition-all" 
                                  onClick={(e) => { e.stopPropagation(); }}
                                >
                                  <Heart size={20} />
                                </button>
                                <button 
                                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#191C1F] hover:bg-[#FA8232] hover:text-white transition-all" 
                                  onClick={(e) => { e.stopPropagation(); !displayProduct.soldOut && addToCart(product); }}
                                >
                                  <ShoppingCart size={20} />
                                </button>
                                <button 
                                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#191C1F] hover:bg-[#FA8232] hover:text-white transition-all" 
                                  onClick={(e) => { e.stopPropagation(); setSelectedProduct(displayProduct); }}
                                >
                                  <Eye size={20} />
                                </button>
                            </div>
                          )}
                        </div>

                        {displayProduct.discountPercentage > 0 && !isSoldOut && !hideDiscount && (
                          <span className="absolute left-3 top-3 text-xs font-semibold px-2.5 py-1 rounded z-10 bg-[#EFD33D] text-black">{`${displayProduct.discountPercentage}% OFF`}</span>
                        )}
                        {isSoldOut && <span className="absolute left-3 top-3 text-xs font-semibold px-2.5 py-1 rounded z-10 bg-[#929FA5] text-white">SOLD OUT</span>}
                        {isHot && <span className={`absolute left-3 ${isFeatured ? 'top-10' : 'top-3'} text-xs font-semibold px-2.5 py-1 rounded z-10 bg-[#EE5858] text-white`}>HOT</span>}
                        {isFeatured && (
                          <div className="flex items-center gap-1 mb-2">
                            {[...Array(5)].map((_, i) => <span key={i} className={i < Math.floor(displayProduct.rating) ? 'text-yellow-400' : 'text-gray-300'}>★</span>)}
                            <span className="text-sm text-gray-500"> ({displayProduct.reviews})</span>
                          </div>
                        )}
                        <h3 className="text-base font-normal mb-2 line-clamp-2 text-black">
                          {product.brand ? `${product.brand} ${product.title}` : product.title}
                        </h3>
                        <div className="flex items-center gap-2 mb-1">
                            {displayProduct.originalPrice && <span className='text-normal text-gray-400 line-through'>${displayProduct.originalPrice.toFixed(2)}</span>}
                            <span className='text-lg font-medium text-[#2DA5F3]'>${product.price.toFixed(2)}</span>
                        </div>
                        
                        {isFeatured && (
                          <p className="text-sm text-gray-500 mb-1 mt-3 line-clamp-4 ">{product.description}</p>
                        )}

                        {isFeatured && (
                          <div className="flex items-center gap-2 mt-7">
                            <button className="bg-[#FFE7D6] p-2.5 rounded-sm hover:bg-orange-200 transition-colors flex items-center justify-center flex-shrink-0 w-10 h-10"><Heart size={iconSize} className="text-black" /></button>
                            <button className="flex-1 bg-[#FA8232] text-white px-4 font-medium hover:bg-[#ff9045] transition-colors flex items-center justify-center gap-2 whitespace-nowrap h-10 min-w-0 text-sm" onClick={() => !displayProduct.soldOut && addToCart(product)} disabled={displayProduct.soldOut}><ShoppingCart size={18} /> ADD TO CART</button>
                            <button className="bg-[#FFE7D6] p-2.5 rounded-sm hover:bg-orange-200 transition-colors flex items-center justify-center flex-shrink-0 w-10 h-10" onClick={() => setSelectedProduct(displayProduct)}><Eye size={iconSize} className="text-black" /></button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>

          {/* Shop with Categories */}
          {currentView === 'home' && (
            <div className="max-w-7xl mx-auto px-4 sm:px-10 py-12">
              <h2 className="text-2xl font-semibold mb-8 text-center text-gray-900">Shop with Categories</h2>
              <div className="relative group/carousel">
                {/* Buttons */}
                <button onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))} disabled={currentIndex === 0} className={`absolute -left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-[#FA8232] text-white shadow-lg transition-all hover:bg-[#e06b1b] ${currentIndex === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}><IoIosArrowRoundBack size={32} /></button>
                <button onClick={() => setCurrentIndex(prev => Math.min(Math.max(0, categories.length - 8), prev + 1))} disabled={currentIndex >= categories.length - 8} className={`absolute -right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-[#FA8232] text-white shadow-lg transition-all hover:bg-[#e06b1b] ${currentIndex >= categories.length - 8 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}><IoIosArrowRoundForward size={32} /></button>
                
                {/* Scroll Container */}
                <div className="overflow-hidden mx-2">
                  <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${currentIndex * (100 / 6)}%)` }}>
                    {categories.filter(cat => cat.slug !== 'womens-bags' && cat.slug !== 'womens-jewellery' && cat.slug !== 'womens-jewelery').map((category) => {
                        const categoryImage = categoryImages[category.slug];
                        return (
                          <div key={category.slug} className="min-w-[50%] sm:min-w-[33.33%] md:min-w-[20%] lg:min-w-[16.666%] px-2 pb-4 pt-1">
                            <div onClick={() => fetchProductsByCategory(category)} className="group border border-[#E4E7E9] rounded-sm bg-white overflow-hidden cursor-pointer hover:shadow-[0_8px_25px_rgba(0,0,0,0.05)] hover:border-orange-200 transition-all duration-300 h-full flex flex-col">
                              <div className="aspect-[1/1] w-full overflow-hidden bg-white relative p-4 flex items-center justify-center">
                                {categoryImage ? <img src={categoryImage} alt={category.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" /> : <div className="w-full h-full flex items-center justify-center bg-gray-50 text-gray-400"><div className="w-6 h-6 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div></div>}
                              </div>
                              <div className="pb-4 pt-2 text-center mt-auto">
                                <h3 className="font-medium text-gray-800 text-sm capitalize truncate group-hover:text-[#FA8232] transition-colors px-2">{category.name}</h3>
                              </div>
                            </div>
                          </div>
                        );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Best Seller Section */}
          {currentView === 'home' && !loading && (
            <div className="max-w-7xl mx-auto px-4 sm:px-10 py-12 rounded-none">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 rounded-none">
                {renderProductColumn("FLASH SALE TODAY", flashSaleProducts)}
                {renderProductColumn("BEST SELLERS", bestSellerProducts)}
                {renderProductColumn("TOP RATED", topRatedProducts)}
                {renderProductColumn("NEW ARRIVAL", newArrivalProducts)}
              </div>
            </div>
          )}
        </>
      )}

      {/* Footer */}
      <footer className="bg-[#191C1F] text-white pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-10 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3"><img src={footerlogo} alt="Company Logo" /></div>
              <div className="space-y-4">
                <div><p className="text-sm text-gray-500 mb-1">Customer Supports:</p><p className="text-lg font-medium text-white">(629) 555-0129</p></div>
                <div className="text-sm text-gray-500 space-y-1"><p>4517 Washington Ave.</p><p>Manchester, Kentucky 39495</p></div>
                <p className="text-sm text-white hover:text-white cursor-pointer transition-colors">info@kinbo.com</p>
              </div>
            </div>
            <div>
              <h4 className="text-white font-light uppercase mb-5">TOP CATEGORY</h4>
              <ul className="space-y-2">
                {categories.slice(0, 3).map(category => (<li key={category.slug}><button onClick={() => fetchProductsByCategory(category)} className="text-sm text-gray-500 hover:text-white capitalize transition-colors text-left">{category.name}</button></li>))}
                <li className="flex items-center gap-3 -ml-3"><div className="w-8 h-[2px] bg-[#EBC80C]"></div><button className="text-sm text-white capitalize text-left font-medium">Accessories</button></li>
                {categories.slice(3, 5).map(category => (<li key={category.slug}><button onClick={() => fetchProductsByCategory(category)} className="text-sm text-gray-500 hover:text-white capitalize transition-colors text-left">{category.name}</button></li>))}
              </ul>
              <button onClick={handleBrowseAll} className="text-[#EBC80C] text-sm mt-2 flex items-center gap-2 hover:translate-x-1 transition-transform">Browse All Product <span className="text-lg">→</span></button>
            </div>
            <div>
              <h4 className="text-white font-light uppercase mb-5 -ml-5">QUICK LINKS</h4>
              <ul className="space-y-2 -ml-5">{['Shop Product', 'Shopping Cart', 'Wishlist', 'Compare', 'Track Order', 'Customer Help', 'About Us'].map((link) => (<li key={link}><a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">{link}</a></li>))}</ul>
            </div>
            <div>
              <h4 className="text-white font-light uppercase mb-5 -ml-16">DOWNLOAD APP</h4>
              <div className="space-y-4 -ml-16">
                <button className="w-[180px] h-[60px] bg-[#303639] px-4 py-3 rounded flex items-center gap-4 hover:bg-[#40474b] transition-colors group">
                    <div className="text-[#2DA5F3]"><img src={playlogo} alt="Play Store" /></div>
                    <div className="text-left"><p className="text-[12px] text-gray-400 mb-1 leading-tight">Get it now</p><p className="text-sm font-semibold text-white leading-tight">Google Play</p></div>
                </button>
                <button className="w-[180px] h-[60px] bg-[#303639] px-4 py-3 rounded flex items-center gap-4 hover:bg-[#40474b] transition-colors group">
                    <div className="text-white"><img src={applelogo} alt="App Store" /></div>
                    <div className="text-left"><p className="text-[12px] text-gray-400 mb-1 leading-tight">Get it now</p><p className="text-sm font-semibold text-white leading-tight">App Store</p></div>
                </button>
              </div>
            </div>
            <div>
              <h4 className="text-white font-light uppercase mb-5 -ml-16">POPULAR TAG</h4>
              <div className="flex flex-wrap gap-x-1.5 gap-y-2 -ml-16">
                {['Game', 'iPhone', 'TV', 'Asus Laptops', 'Macbook', 'SSD', 'Graphics Card', 'Power Bank', 'Smart TV', 'Speaker', 'Tablet', 'Microwave', 'Samsung'].map(tag => (
                  <a key={tag} href="#" className={`px-2.5 py-1.5 border rounded-sm text-sm transition-all duration-200 ${tag === '' ? 'border-white text-white bg-transparent' : 'border-[#303639] text-white hover:border-white hover:text-white bg-transparent'}`}>{tag}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800"><div className="max-w-7xl mx-auto px-4 sm:px-10 py-8 text-center"><p className="text-gray-500 text-sm">Kinbo - eCommerce Template © 2021. Design by Templatecookie</p></div></div>
      </footer>

      {/* Product Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-6xl">

            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute -right-14 top-0 bg-gray-800 hover:bg-gray-700 text-white rounded-full p-2 transition-colors shadow-lg z-[60] flex items-center justify-center"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            <div className="bg-white rounded-sm shadow-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  
                  {/* Left Column: Image */}
                  <div className="bg-gray-100 border border-gray-200 rounded-sm flex items-center justify-center p-6 h-[450px]">
                    <img
                      src={selectedProduct.thumbnail}
                      alt={selectedProduct.title}
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>

                  {/* Right Column: Details */}
                  <div className="flex flex-col">
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-2"> 
                      <div className="flex text-[#FA8232] text-sm">
                        {[...Array(5)].map((_, i) => (
                          <span key={i}>
                            {i < Math.floor(selectedProduct.rating) ? '★' : '☆'}
                          </span>
                        ))}
                      </div>
                      <span className="text-sm text-gray-900 font-medium">{selectedProduct.rating} Star Rating</span>
                      <span className="text-sm text-gray-500">({selectedProduct.reviews} User feedback)</span>
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl text-gray-900 font-normal mb-3 leading-tight">
                      {selectedProduct.title}
                    </h2>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-2 gap-y-2 gap-x-8 text-sm mb-5">
                      <div className="flex gap-2">
                        <span className="text-gray-500">Sku:</span>
                        <span className="text-gray-900 font-medium">A264671</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-gray-500">Availability:</span>
                        <span className={selectedProduct.soldOut ? 'text-red-500 font-medium' : 'text-[#2DB224] font-medium'}>
                          {selectedProduct.soldOut ? 'Out of Stock' : 'In Stock'}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-gray-500">Brand:</span>
                        <span className="text-gray-900 font-medium">{selectedProduct.brand || 'Generic'}</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-gray-500">Category:</span>
                        <span className="text-gray-900 font-medium capitalize">{selectedProduct.category}</span>
                      </div>
                    </div>

                    {/* Price Section */}
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-2xl font-bold text-[#2DA5F3]">
                        ${selectedProduct.price.toFixed(2)}
                      </span>
                      {selectedProduct.originalPrice && (
                        <span className="text-gray-400 line-through text-lg">
                          ${selectedProduct.originalPrice.toFixed(2)}
                        </span>
                      )}
                      {selectedProduct.discount && (
                        <span className="bg-[#EFD33D] text-black text-sm font-semibold px-2 py-1 rounded-sm">
                          {selectedProduct.discount}
                        </span>
                      )}
                    </div>
                    <div className="border-t border-gray-200 mb-8"></div>
                    <div className="flex flex-wrap gap-4 items-center mt-auto">
                      <div className="flex items-center border border-gray-300 rounded-sm h-12">
                        <button
                          onClick={() => {
                            const input = document.getElementById('modal-quantity');
                            if (input) input.value = Math.max(1, parseInt(input.value) - 1);
                          }}
                          className="px-4 h-full hover:bg-gray-50 text-gray-600 transition-colors flex items-center"
                        >
                          <Minus size={16} />
                        </button>
                        <input
                          id="modal-quantity"
                          type="number"
                          defaultValue="1"
                          min="1"
                          className="w-12 h-full text-center focus:outline-none text-gray-900 font-medium"
                        />
                        <button
                          onClick={() => {
                            const input = document.getElementById('modal-quantity');
                            if (input) input.value = parseInt(input.value) + 1;
                          }}
                          className="px-4 h-full hover:bg-gray-50 text-gray-600 transition-colors flex items-center"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button
                        onClick={() => {
                          const quantity = parseInt(document.getElementById('modal-quantity').value);
                          !selectedProduct.soldOut && addToCart(selectedProduct, quantity);
                          setSelectedProduct(null);
                        }}
                        disabled={selectedProduct.soldOut}
                        className={`
                          h-12 flex-1 min-w-[200px] px-8 rounded-sm font-bold text-sm tracking-wide flex items-center justify-center gap-3 transition-all uppercase whitespace-nowrap
                          ${selectedProduct.soldOut 
                            ? 'bg-gray-300 cursor-not-allowed text-gray-500' 
                            : 'bg-[#FA8232] hover:bg-[#E07122] text-white shadow-sm hover:shadow-md'}
                        `}
                      >
                        Add to Cart
                        <span className="text-lg">
                          <ShoppingCart size={20} />
                        </span>
                      </button>
                      <button
                        disabled={selectedProduct.soldOut}
                        className={`
                          h-12 px-8 rounded-sm font-bold text-sm tracking-wide border-2 uppercase transition-all whitespace-nowrap
                          ${selectedProduct.soldOut 
                            ? 'border-gray-300 text-gray-400 cursor-not-allowed'
                            : 'border-[#FA8232] text-[#FA8232] bg-white hover:bg-orange-50'}
                        `}
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EcommerceWebsite;