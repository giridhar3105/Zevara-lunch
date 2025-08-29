import { useEffect, useState } from 'react';
import { ChevronDown, Instagram, MessageCircle, Phone, Star, Sparkles, Crown, Heart, Diamond } from 'lucide-react';

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubscribe = () => {
    if (email.trim()) {
      setIsSubscribed(true);
      // You can add actual email subscription logic here
      console.log('Subscribed with email:', email);
    }
  };

  const productCategories = [
    { name: 'Necklaces', image: 'https://www.chidambaramgoldcovering.com/image/cache/catalog/ChidambaramGoldCovering/necklace/nckn3216-latest-single-ruby-stone-heart-design-one-gram-gold-necklace-shop-online-1-850x1000.jpg', icon: Diamond },
    { name: 'Earrings', image: 'https://cdn.shopify.com/s/files/1/2436/4429/files/650-707-RG_ER.jpg?v=1754559516', icon: Sparkles },
    { name: 'Bangles', image: 'https://www.jewelove.in/cdn/shop/files/jewelove-single-line-diamond-bangles-pair-for-women-jl-au-102-41424752673009_1118x.jpg?v=1726326509', icon: Crown },
    { name: 'Rings', image: 'https://www.candere.com/media/jewellery/images/GR00183__1.jpeg', icon: Heart },
    { name: 'Bridal Collections', image: 'https://5.imimg.com/data5/SELLER/Default/2024/5/418884504/AL/YH/IA/23402386/bridal-antique-jewellery-set-500x500.jpg', icon: Star },
  ];

  const highlights = [
    { number: '30K+', text: 'Unique Designs', description: 'Curated collection of exquisite ornaments' },
    { number: '100%', text: 'Quality Assured', description: 'Premium 1 gram gold with authenticity guarantee' },
    { number: '₹99', text: 'Starting Price', description: 'Luxury made accessible for everyone' },
    { number: '24/7', text: 'Support', description: 'Dedicated customer service across India' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Logo in top right corner */}
        <div className="absolute top-8 left-8 z-30">
          <img 
            src="/logo.jpeg" 
            alt="Zevara Logo" 
            className="h-16 w-auto object-contain"
          />
        </div>
        
        {/* Background with parallax effect */}
        <div 
          className="absolute inset-0 z-0"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/30 z-10"></div>
          <img 
            src="/Intro.jpeg"
            alt="Zevara Hero Background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className={`relative z-20 text-center px-6 max-w-4xl mx-auto transform transition-all duration-1500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 mb-6">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <span className="text-white text-sm font-medium">Launching Soon in India</span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight">
            <span className="block">Zevara</span>
            <span className="text-yellow-300 block text-3xl md:text-4xl lg:text-5xl font-light mt-2">
              is Coming Soon
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-4 font-light">
            1 Gram Gold Jewellery for Everyone
          </p>
          
          <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto">
            30,000+ Ornaments • Affordable Prices • Elegant Designs
          </p>
          
          <button className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-lg font-semibold hover:from-yellow-300 hover:via-yellow-400 hover:to-yellow-500 transform hover:scale-105 transition-all duration-300 shadow-2xl">
            Stay Connected
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white/60" />
        </div>
      </section>

      {/* About Zevara Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-8">
              About <span className="text-yellow-600">Zevara</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-12">
              Zevara is India's exclusive ecommerce platform for 1 Gram Gold Jewellery. 
              With over 30,000+ ornaments, we bring timeless elegance at prices everyone can afford. 
              Our mission is to make luxury accessible while preserving the artistry and tradition of Indian jewelry.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {highlights.map((highlight, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-yellow-600 mb-2">
                    {highlight.number}
                  </div>
                  <div className="text-lg font-semibold text-gray-900 mb-1">
                    {highlight.text}
                  </div>
                  <div className="text-sm text-gray-600">
                    {highlight.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
              Our <span className="text-yellow-600">Collections</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our exquisite range of 1 gram gold jewelry, crafted with precision and designed for modern elegance.
            </p>
            <div className="inline-block bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium mt-4">
              Affordable Luxury
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {productCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div 
                  key={index}
                  className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 overflow-hidden"
                >
                  <div className="aspect-square relative overflow-hidden">
                    <img 
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                      <IconComponent className="w-5 h-5 text-yellow-600" />
                    </div>
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-serif text-gray-900 mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Exquisite designs starting from ₹99
                    </p>
                    <div className="mt-4 flex justify-center">
                      <div className="w-12 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Zevara */}
      <section className="py-24 bg-gradient-to-br from-yellow-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
              Why Choose <span className="text-yellow-600">Zevara</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the perfect blend of traditional craftsmanship and modern convenience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
            <div className="text-center group w-full">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-yellow-200 transition-colors duration-300">
                  <Diamond className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">30K+ Designs</h3>
                <p className="text-gray-600 flex-grow">
                  Vast collection of unique ornaments for every occasion and taste.
                </p>
              </div>
            </div>

            <div className="text-center group w-full">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-yellow-200 transition-colors duration-300">
                  <Heart className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Affordable Prices</h3>
                <p className="text-gray-600 flex-grow">
                  Premium quality jewelry at prices that don't break the bank.
                </p>
              </div>
            </div>

            <div className="text-center group w-full">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-yellow-200 transition-colors duration-300">
                  <Star className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Quality Assured</h3>
                <p className="text-gray-600 flex-grow">
                  Every piece guaranteed for authenticity and premium craftsmanship.
                </p>
              </div>
            </div>

            <div className="text-center group w-full">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-yellow-200 transition-colors duration-300">
                  <Crown className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">India-wide</h3>
                <p className="text-gray-600 flex-grow">
                  Reliable delivery and service across all major cities in India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Launch Announcement */}
      <section className="py-24 bg-gradient-to-r from-gray-900 via-black to-gray-900 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/10 to-transparent"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="mb-8">
            <Sparkles className="w-12 h-12 text-yellow-400 mx-auto mb-6 animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
              The Wait is Almost Over
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              We are excited to launch soon! Stay tuned for the official launch date and exclusive first-day offers. 
              Be among the first to experience luxury that's within reach.
            </p>
            <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-8 py-4">
              <span className="text-white font-medium">Coming Soon to India</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stay Connected Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            Stay <span className="text-yellow-600">Connected</span>
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Follow us for exclusive previews, launch updates, and special offers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <a 
              href="https://instagram.com/zevara.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-4 bg-white border-2 border-gray-200 text-gray-800 px-8 py-6 rounded-2xl hover:border-gray-300 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
            >
              <Instagram className="w-6 h-6 text-gray-600 group-hover:text-gray-800" />
              <div className="text-left">
                <div className="font-semibold text-gray-900">Instagram</div>
                <div className="text-sm text-gray-600">@zevara.in</div>
              </div>
            </a>

            <a 
              href="https://wa.me/918383914859" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-4 bg-white border-2 border-gray-200 text-gray-800 px-8 py-6 rounded-2xl hover:border-gray-300 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
            >
              <MessageCircle className="w-6 h-6 text-gray-600 group-hover:text-gray-800" />
              <div className="text-left">
                <div className="font-semibold text-gray-900">WhatsApp</div>
                <div className="text-sm text-gray-600">+91 8383914859</div>
              </div>
            </a>

            <a 
              href="tel:+918383914859" 
              className="group flex items-center justify-center gap-4 bg-white border-2 border-gray-200 text-gray-800 px-8 py-6 rounded-2xl hover:border-gray-300 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
            >
              <Phone className="w-6 h-6 text-gray-600 group-hover:text-gray-800" />
              <div className="text-left">
                <div className="font-semibold text-gray-900">Call Us</div>
                <div className="text-sm text-gray-600">+91 8383914859</div>
              </div>
            </a>
          </div>

          <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-12 py-4 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transform hover:scale-105 transition-all duration-300 shadow-xl">
            Get Launch Updates
          </button>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-r from-yellow-50 to-white border-t border-yellow-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-serif text-gray-900 mb-4">
            Be the First to Know
          </h3>
          <p className="text-gray-600 mb-8">
            Subscribe for exclusive launch updates and special early-bird offers.
          </p>
          {!isSubscribed ? (
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              />
              <button 
                onClick={handleSubscribe}
                className="bg-yellow-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-yellow-700 transition-colors duration-300"
              >
                Subscribe
              </button>
            </div>
          ) : (
            <div className="max-w-md mx-auto">
              <div className="bg-green-50 border border-green-200 rounded-full px-8 py-4 text-center">
                <div className="flex items-center justify-center gap-2 text-green-700">
                  <Heart className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-lg">Thank you for subscribe!</span>
                </div>
                <p className="text-green-600 text-sm mt-1">We'll keep you updated on our launch.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center">
            <div className="mb-8">
              <div className="flex justify-center mb-2">
                <img 
                  src="/logo.jpeg" 
                  alt="Zevara Logo" 
                  className="h-12 w-auto object-contain"
                />
              </div>
              <p className="text-gray-400">1 Gram Gold Jewellery Platform</p>
            </div>
            
            <div className="flex justify-center gap-8 mb-8">
              <a href="https://instagram.com/zevara.in" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="https://wa.me/918383914859" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">
                <MessageCircle className="w-6 h-6" />
              </a>
              <a href="tel:+918383914859" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">
                <Phone className="w-6 h-6" />
              </a>
            </div>
            
            <div className="border-t border-gray-800 pt-8">
              <p className="text-gray-400">
                © 2025 Zevara. All Rights Reserved.
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Launching Soon • Made with ♥️ in India
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;