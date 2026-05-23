"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { Phone, MapPin, Sprout, Truck, Award, Menu, X, MessageCircle, CheckCircle } from "lucide-react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", quantity: "", type: "full-lorry", message: "" });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `*New Inquiry - Shanmuka Traders*\n\nName: ${formData.name}\nPhone: ${formData.phone}\nQuantity: ${formData.quantity} saplings\nType: ${formData.type}\nDelivery: ${formData.message}`;
    window.open(`https://wa.me/919849154559?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <main className="min-h-screen bg-white">
      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className={`font-serif text-2xl font-extrabold ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              Shanmuka<span className="text-lime-500">Traders</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              {['Home', 'About', 'Gallery', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className={`font-medium hover:text-lime-500 transition-colors ${scrolled ? 'text-gray-700' : 'text-white'}`}>
                  {item}
                </a>
              ))}
              <a href="tel:+919849154559" className="bg-gradient-to-r from-lime-500 to-green-600 text-white px-6 py-2.5 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg">
                🚛 Book Lorry
              </a>
            </div>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden">
              {mobileMenu ? <X className={scrolled ? 'text-gray-900' : 'text-white'} /> : <Menu className={scrolled ? 'text-gray-900' : 'text-white'} />}
            </button>
          </div>
        </div>
        {mobileMenu && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-6 space-y-4">
              {['Home', 'About', 'Gallery', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenu(false)} className="block text-gray-700 font-medium">
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* HOME - photo.jpg */}
      <section id="home" className="relative h-screen w-full overflow-hidden">
        <Image src="/images/photo.jpg" alt="Casuarina Plantation" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/90 via-emerald-800/80 to-lime-900/90" />
        <div className="relative z-10 flex h-full items-center justify-center px-4">
          <div className="text-center max-w-5xl">
            <p className="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-6 py-2 rounded-full text-sm md:text-base font-bold mb-6 shadow-xl">
              🚛 5000+ PLANTS PER LORRY • PAN-AP DELIVERY
            </p>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-black mb-6 leading-[0.9] text-white drop-shadow-2xl">
              Shanmuka<br/>
              <span className="bg-gradient-to-r from-lime-300 via-yellow-300 to-green-300 bg-clip-text text-transparent">
                Traders
              </span>
            </h1>
            <p className="text-lg md:text-2xl max-w-3xl mx-auto mb-10 text-gray-100 leading-relaxed">
              Premium <span className="text-lime-300 font-bold">Casuarina saplings</span> from Gudur. 
              Direct lorry delivery • <span className="text-yellow-300 font-bold">Zero middlemen</span> • 98% survival
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="bg-gradient-to-r from-lime-500 via-green-500 to-emerald-500 text-white px-10 py-5 rounded-full text-lg font-bold hover:scale-105 transition-all shadow-2xl shadow-lime-500/50">
                Book 5000 Saplings Now →
              </a>
              <a href="https://wa.me/919849154559" target="_blank" className="bg-white/15 backdrop-blur-xl border-2 border-white/40 text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-white/25 transition-all">
                WhatsApp Price
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative py-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-lime-500 via-green-500 via-emerald-500 to-teal-500"></div>
        <div className="relative max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center px-6 text-white">
          <div><p className="text-5xl mb-2">🚛</p><p className="text-4xl font-extrabold mb-1">5000+</p><p className="font-semibold">Plants/Lorry</p></div>
          <div><p className="text-5xl mb-2">⚡</p><p className="text-4xl font-extrabold mb-1">24hrs</p><p className="font-semibold">AP Delivery</p></div>
          <div><p className="text-5xl mb-2">📈</p><p className="text-4xl font-extrabold mb-1">3-4 Yrs</p><p className="font-semibold">Harvest Ready</p></div>
          <div><p className="text-5xl mb-2">✅</p><p className="text-4xl font-extrabold mb-1">98%</p><p className="font-semibold">Survival Rate</p></div>
        </div>
      </section>

      {/* ABOUT - photo1.jpeg */}
      <section id="about" className="py-20 px-4 bg-gradient-to-b from-green-50 via-lime-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <p className="text-lime-600 font-bold mb-3 tracking-wider">ABOUT SHANMUKA TRADERS</p>
              <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-gray-900">
                Growing <span className="text-transparent bg-gradient-to-r from-lime-600 via-green-600 to-emerald-600 bg-clip-text">Your Profit</span>
              </h2>
              <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                From our Gudur plantation, we supply the healthiest Casuarina saplings across Andhra Pradesh. 
                Every plant is nursery-raised with 98% survival guarantee.
              </p>
              <div className="space-y-4">
                {[
                  "Direct from plantation - No middlemen commission",
                  "Free lorry delivery for 2500+ saplings",
                  "Free planting guidance & soil testing",
                  "5% extra saplings on full lorry orders"
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-lime-600 flex-shrink-0" />
                    <p className="text-gray-700 font-medium">{point}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image src="/images/photo1.jpeg" alt="Young Casuarina Plants" fill className="object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
                <p className="text-3xl font-bold">6-Month Saplings</p>
                <p className="text-lime-300">Ready for your farm</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Sprout, title: "Premium Quality", desc: "Hand-picked healthy saplings. 2-5 ft tall. Disease-free certified.", color: "from-lime-400 to-green-500" },
              { icon: Truck, title: "Lorry Transport", desc: "5,000 plants per trip. Refrigerated transport. Unloading help included.", color: "from-yellow-400 to-orange-500" },
              { icon: Award, title: "Fast Returns", desc: "Harvest in 3-4 years. ₹2L+ per acre. Paper mills buy year-round.", color: "from-emerald-400 to-teal-500" },
            ].map((item, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-gray-100">
                <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY - FIXED WITH CORRECT EXTENSIONS + CLOSING DIVS */}
      <section id="gallery" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-4 text-center text-gray-900">
            Our <span className="text-transparent bg-gradient-to-r from-lime-500 via-green-600 to-emerald-600 bg-clip-text">Casuarina Gallery</span>
          </h2>
          <p className="text-center text-xl text-gray-600 mb-16">Every photo shows our real Casuarina from Gudur</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative h-96 rounded-3xl overflow-hidden group">
              <Image src="/images/photo2.jpeg" alt="6 Month Sapling" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <h3 className="text-3xl font-bold mb-2">6-Month Sapling</h3>
                <p className="text-lime-300 font-semibold">₹8 per plant • 2-3 ft tall</p>
              </div>
            </div>
            <div className="relative h-96 rounded-3xl overflow-hidden group">
              <Image src="/images/photo3.jpeg" alt="1 Year Sapling" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <h3 className="text-3xl font-bold mb-2">1-Year Sapling</h3>
                <p className="text-lime-300 font-semibold">₹15 per plant • 4-5 ft tall</p>
              </div>
            </div>
            <div className="relative h-96 rounded-3xl overflow-hidden group">
              <Image src="/images/photo4.png" alt="Casuarina Field" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <h3 className="text-3xl font-bold mb-2">3-Year Growth</h3>
                <p className="text-lime-300 font-semibold">Almost harvest ready</p>
              </div>
            </div>
            <div className="relative h-96 rounded-3xl overflow-hidden group">
              <Image src="/images/photo.jpg" alt="Plantation" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <h3 className="text-3xl font-bold mb-2">Gudur Farm</h3>
                <p className="text-lime-300 font-semibold">50,000+ saplings yearly</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-lime-400 font-bold mb-3 tracking-wider">🚛 BOOK YOUR LORRY NOW</p>
            <h2 className="font-serif text-5xl md:text-6xl font-bold mb-4">
              Contact <span className="text-transparent bg-gradient-to-r from-lime-400 via-yellow-300 to-green-300 bg-clip-text">Shanmuka Traders</span>
            </h2>
            <p className="text-xl text-gray-300">Next lorry dispatch: Tomorrow 6 AM • 5,000 saplings ready to load</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <a href="tel:+919876543210" className="flex items-start gap-6 bg-gradient-to-r from-lime-500/20 to-green-500/20 backdrop-blur-lg border-2 border-lime-400/30 p-6 rounded-2xl hover:scale-105 transition-all">
                <div className="w-14 h-14 bg-gradient-to-br from-lime-500 to-green-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Phone className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Call for Lorry Booking</h3>
                  <p className="text-2xl text-lime-400 font-semibold mb-1">+91 9849154559</p>
                  <p className="text-sm text-gray-300">6 AM - 9 PM • All days • Instant booking</p>
                </div>
              </a>
              <a href="https://wa.me/919849154559" target="_blank" className="flex items-start gap-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-lg border-2 border-green-400/30 p-6 rounded-2xl hover:scale-105 transition-all">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">WhatsApp Business</h3>
                  <p className="text-2xl text-lime-400 font-semibold mb-1">+91 9849154559</p>
                  <p className="text-sm text-gray-300">Get lorry pricing in 2 minutes</p>
                </div>
              </a>
              <div className="flex items-start gap-6 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-lg border-2 border-yellow-400/30 p-6 rounded-2xl">
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Plantation & Loading Point</h3>
                  <p className="text-lg text-gray-200 mb-1">Shanmuka Traders</p>
                  <p className="text-gray-300">Gudur, SPSR Nellore, AP - 524222</p>
                  <p className="text-sm text-lime-400 mt-2">Visit us to see plants before booking</p>
                </div>
              </div>
            </div>
            <div>
              <div className="bg-white/10 backdrop-blur-xl border-2 border-white/20 p-8 rounded-3xl shadow-2xl">
                <h3 className="text-2xl font-bold mb-2">Book Full Lorry Load</h3>
                <p className="text-lime-300 mb-6 font-semibold">5,000 saplings • Free AP delivery • Call in 1 hour</p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name *</label>
                    <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-400 focus:outline-none focus:border-lime-400 transition-colors" placeholder="Enter your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                    <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-400 focus:outline-none focus:border-lime-400 transition-colors" placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Saplings Needed *</label>
                      <input type="number" required value={formData.quantity} onChange={(e) => setFormData({...formData, quantity: e.target.value})} className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-400 focus:outline-none focus:border-lime-400 transition-colors" placeholder="5000" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Load Type *</label>
                      <select value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})} className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-lime-400 transition-colors">
                        <option value="full-lorry" className="bg-gray-900">Full Lorry 5000</option>
                        <option value="half-lorry" className="bg-gray-900">Half Lorry 2500</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Delivery Village/District</label>
                    <textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows={3} className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-400 focus:outline-none focus:border-lime-400 transition-colors resize-none" placeholder="Where to deliver?" />
                  </div>
                  <button type="submit" className="w-full bg-gradient-to-r from-lime-500 via-green-500 to-emerald-500 hover:from-lime-400 hover:to-emerald-400 text-white font-bold py-4 rounded-xl text-lg transition-all hover:scale-[1.02] shadow-lg shadow-lime-500/40">
                    Send Inquiry on WhatsApp →
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-white text-center py-6">
        <p>© 2026 Shanmuka Traders | Casuarina Lorry Suppliers, Duttaluru AP</p>
      </footer>
    </main>
  );
}