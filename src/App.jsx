import { motion, useScroll, useTransform } from "motion/react";
import { 
  Paintbrush, 
  Droplets, 
  ShieldCheck, 
  Clock, 
  Users, 
  CheckCircle2, 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle,
  Map,
  ChevronRight,
  Menu,
  X,
  Star,
  Palette
} from "lucide-react";
import { useState, useEffect } from "react";
import SilkPaintInfo from "./components/SilkPaintInfo.jsx";

// Import assets
import emulsionImg from "./assets/emulsion.jpg";
import emulsionProjectImg from "./assets/emulsion_project.png";
import heroImg from "./assets/hero.png";
import mattImg from "./assets/matt.jpg";
import matt2Img from "./assets/matt2.png";
import silkImg from "./assets/silk.jpg";
import silk4Img from "./assets/silk4.png";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 100], ["rgba(253, 252, 240, 0)", "rgba(253, 252, 240, 0.8)"]);
  const navShadow = useTransform(scrollY, [0, 100], ["none", "0 4px 6px -1px rgb(0 0 0 / 0.1)"]);

  const products = [
    {
      name: "Emulsion Paint",
      price: "₦15,000",
      description: "High-quality water-based paint for interior and exterior walls. Provides a smooth, matte finish that is easy to apply.",
      image: emulsionImg
    },
    {
      name: "Matt Paint",
      price: "₦40,000",
      description: "Premium matte finish with excellent coverage. Perfect for hiding surface imperfections and creating a sophisticated, non-reflective look.",
      image: mattImg
    },
    {
      name: "Silk Paint",
      price: "₦75,000",
      description: "Luxurious satin finish that is highly durable and washable. Ideal for high-traffic areas like corridors and kitchens.",
      image: silkImg
    }
  ];

  const finishes = [
    { 
      name: "Premium Matt", 
      tag: "Matt",
      description: "A sophisticated, non-reflective finish that hides imperfections.",
      image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=1000" 
    },
    { 
      name: "Classic Emulsion", 
      tag: "Emulsion",
      description: "Smooth, versatile, and perfect for all interior living spaces.",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1000" 
    },
    { 
      name: "Luxury Silk", 
      tag: "Silk",
      description: "A durable satin glow that is easy to clean and maintain.",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1000" 
    },
    { 
      name: "Exterior Weatherproof", 
      tag: "Exterior",
      description: "Maximum protection against harsh weather conditions.",
      image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1000" 
    }
  ];

  const services = [
    {
      title: "Wall Painting",
      icon: <Paintbrush className="w-8 h-8 text-brand-green" />,
      description: "Professional interior and exterior painting services tailored to your aesthetic preferences."
    },
    {
      title: "Surface Preparation",
      icon: <Droplets className="w-8 h-8 text-brand-blue" />,
      description: "Thorough cleaning, sanding, and priming to ensure a long-lasting and flawless paint finish."
    },
    {
      title: "Color Consultation",
      icon: <Palette className="w-8 h-8 text-brand-orange" />,
      description: "Expert advice on color selection to create the perfect mood and atmosphere for your space."
    }
  ];

  const trustPoints = [
    { title: "High Durability", icon: <ShieldCheck className="w-6 h-6" /> },
    { title: "Weather Resistance", icon: <Clock className="w-6 h-6" /> },
    { title: "Smooth Finish", icon: <CheckCircle2 className="w-6 h-6" /> },
    { title: "Skilled Professionals", icon: <Users className="w-6 h-6" /> }
  ];

  const portfolio = [
    { image: matt2Img, title: "Modern Living Room" },
    { image: emulsionProjectImg, title: "Corporate Office" },
    { image: silk4Img, title: "Silk Paint Hallway Transformation" }
  ];

  const testimonials = [
    { name: "Chidi Okafor", role: "Homeowner", text: "Samvas Paints transformed my home. The durability is unmatched, even after two rainy seasons." },
    { name: "Nwigbo Julieth", role: "Interior Designer", text: "I always recommend Samvas to my clients. Their silk finish is simply the best in the market." },
    { name: "Obinna Martins", role: "Contractor", text: "Reliable supply and consistent quality. They are my go-to paint brand for all major projects." }
  ];

  return (
    <div className="min-h-screen selection:bg-brand-green selection:text-white">
      {/* Navigation */}
      <motion.nav 
        style={{ backgroundColor: navBg, boxShadow: navShadow }}
        className="fixed top-4 left-6 right-6 z-50 transition-all duration-300 backdrop-blur-md rounded-2xl border border-white/20"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-green rounded-lg flex items-center justify-center">
              <Paintbrush className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-display font-bold tracking-tight text-brand-blue">SAMVAS <span className="text-brand-green">PAINTS</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {["About", "Products", "Services", "Portfolio", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-slate-600 hover:text-brand-green transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-brand-light/95 backdrop-blur-xl border-t border-white/20 px-6 py-8 flex flex-col gap-6 rounded-b-2xl"
          >
            {["About", "Products", "Services", "Portfolio", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-lg font-medium text-slate-800"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            src={heroImg}
            alt="Samvas Paints Hero"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/90 via-brand-blue/40 to-transparent mix-blend-multiply" />
          <div className="absolute inset-0 bg-black/20" />
          
          {/* Animated Paint Flow Effect */}
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-1/2 -left-1/4 w-[150%] h-[150%] bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] pointer-events-none"
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight"
          >
            Samvas Paints <br />
            <span className="text-brand-orange">Available in Nigeria</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light"
          >
            Delivering vibrant and durable paints for homes and businesses across the nation.
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center relative">
            <div className="absolute -top-20 -left-20 w-96 h-96 bg-brand-green/5 rounded-full blur-[100px] -z-10" />
            <motion.div {...fadeIn}>
              <span className="text-brand-green font-semibold tracking-wider uppercase text-sm mb-4 block">Our Story</span>
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-6">Quality You Can Trust, <br />Durability You Can See</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Samvas Paints has been at the forefront of the Nigerian paint industry, providing high-performance coating solutions that stand the test of time. Our commitment to quality ensures that every bucket of paint we produce delivers exceptional coverage and a vibrant finish. <strong>We are proud to offer nationwide delivery on all orders.</strong>
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 bg-white/40 backdrop-blur-sm rounded-xl border border-white/50 shadow-sm">
                  <h4 className="font-bold text-brand-blue text-xl mb-1">100%</h4>
                  <p className="text-sm text-slate-500">Quality Assurance</p>
                </div>
                <div className="p-4 bg-white/40 backdrop-blur-sm rounded-xl border border-white/50 shadow-sm">
                  <h4 className="font-bold text-brand-green text-xl mb-1">10+ Years</h4>
                  <p className="text-sm text-slate-500">Industry Experience</p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1562664377-709f2c337eb2?auto=format&fit=crop&q=80&w=1200"
                alt="Samvas Paints Buckets Stack"
                className="rounded-2xl shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 z-20 bg-brand-green text-white px-4 py-2 rounded-lg font-bold shadow-lg flex items-center gap-2">
                <Droplets className="w-5 h-5" />
                <span>Available in Nigeria</span>
              </div>
              <div className="absolute bottom-4 right-4 z-20 bg-brand-blue text-white px-4 py-2 rounded-lg font-bold shadow-lg flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                <span>Nationwide Delivery</span>
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl -z-0" />
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-brand-green/10 rounded-full blur-3xl -z-0" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="products" className="py-24 bg-brand-light-alt">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 relative">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl -z-10" />
            <motion.h2 {...fadeIn} className="text-4xl font-display font-bold text-slate-900 mb-4">Our Premium Collection</motion.h2>
            <motion.p {...fadeIn} className="text-slate-600 max-w-2xl mx-auto">Explore our range of high-performance paints designed for every surface and style.</motion.p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {products.map((product, idx) => (
              <motion.div 
                key={idx}
                variants={fadeIn}
                whileHover={{ y: -10 }}
                className="bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-white/50 group"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {product.name === "Silk Paint" && (
                    <div className="absolute top-4 right-4 px-4 py-1.5 bg-brand-green text-white text-[10px] font-bold rounded-full shadow-lg shadow-brand-green/20 uppercase tracking-widest z-10">
                      Best Seller
                    </div>
                  )}
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-slate-900">{product.name}</h3>
                    <span className="text-brand-green font-bold text-lg">{product.price}</span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {product.description}
                  </p>
                  <div className="flex items-center gap-2 text-brand-green font-bold text-sm group-hover:gap-3 transition-all">
                    View Specifications <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Silk Paint Excellence Feature */}
      <SilkPaintInfo />

      {/* Finish Gallery */}
      <section className="py-24 bg-brand-light overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 relative">
            <div className="absolute -top-10 left-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl -z-10" />
            <motion.div {...fadeIn}>
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">Finish Gallery</h2>
              <p className="text-slate-600 max-w-md">See how our different paint types transform real walls with unique textures and glows.</p>
            </motion.div>
            <motion.div {...fadeIn} className="flex flex-wrap gap-2">
              <div className="px-5 py-2 bg-white/60 backdrop-blur-sm rounded-full text-xs font-bold text-slate-600 border border-white/50 shadow-sm uppercase tracking-widest">Matt</div>
              <div className="px-5 py-2 bg-white/60 backdrop-blur-sm rounded-full text-xs font-bold text-slate-600 border border-white/50 shadow-sm uppercase tracking-widest">Emulsion</div>
              <div className="px-5 py-2 bg-brand-green text-white rounded-full text-xs font-bold border border-brand-green shadow-lg shadow-brand-green/20 uppercase tracking-widest">Silk</div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {finishes.map((finish, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer bg-white/40 backdrop-blur-sm p-4 rounded-[2rem] border border-white/50 transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg mb-4">
                  <img 
                    src={finish.image} 
                    alt={finish.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-brand-blue text-[10px] font-bold rounded-full uppercase tracking-widest">
                    {finish.tag}
                  </div>
                </div>
                <h4 className="font-bold text-slate-900 mb-2 group-hover:text-brand-green transition-colors">{finish.name}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{finish.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-brand-blue text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2 {...fadeIn} className="text-4xl font-display font-bold mb-4">Professional Services</motion.h2>
            <motion.p {...fadeIn} className="text-white/70 max-w-2xl mx-auto">Beyond providing quality paint, we offer expert services to ensure your project is a success.</motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                {...fadeIn}
                className="text-center p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-white/60 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center relative">
            <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] -z-10" />
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200"
                alt="Modern painted building"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div {...fadeIn}>
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">Why Samvas Paints?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {trustPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-white/40 backdrop-blur-sm border border-white/50 shadow-sm">
                    <div className="w-10 h-10 bg-brand-green/10 rounded-lg flex items-center justify-center text-brand-green shrink-0">
                      {point.icon}
                    </div>
                    <h4 className="font-semibold text-slate-800 leading-tight pt-2">{point.title}</h4>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-slate-600 leading-relaxed">
                We don't just sell paint; we provide peace of mind. Our products are formulated to withstand the harsh tropical climate of Nigeria, ensuring your buildings stay beautiful for years.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-brand-light-alt">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 relative">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-64 bg-brand-blue/5 rounded-full blur-3xl -z-10" />
            <motion.h2 {...fadeIn} className="text-4xl font-display font-bold text-slate-900 mb-4">Our Recent Projects</motion.h2>
            <motion.p {...fadeIn} className="text-slate-600">Witness the transformation we bring to every space we touch.</motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {portfolio.map((project, idx) => (
              <motion.div 
                key={idx}
                {...fadeIn}
                className="group relative"
              >
                <div className="relative aspect-video rounded-3xl overflow-hidden shadow-lg">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer" 
                  />
                  <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-white text-xl font-bold">{project.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 relative">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl -z-10" />
            <motion.h2 {...fadeIn} className="text-4xl font-display font-bold text-slate-900 mb-4">What Our Clients Say</motion.h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx}
                {...fadeIn}
                className="p-8 rounded-3xl bg-white/60 backdrop-blur-md border border-white/50 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex gap-1 text-brand-orange mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-slate-600 italic mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center text-white font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-brand-blue text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div {...fadeIn} className="relative">
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl -z-10" />
              <h2 className="text-4xl font-display font-bold mb-8">Get in Touch</h2>
              <p className="text-white/70 mb-12 text-lg leading-relaxed">
                Ready to start your next painting project? Contact us today for inquiries, quotes, or professional advice. Our team is ready to help you bring your vision to life.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-colors">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 uppercase tracking-widest mb-1">Call Us</p>
                    <p className="text-xl font-bold">+234 800 123 4567</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-colors">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 uppercase tracking-widest mb-1">Email Us</p>
                    <p className="text-xl font-bold">info@samvaspaints.com.ng</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-brand-blue group-hover:bg-white group-hover:text-brand-blue transition-colors">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 uppercase tracking-widest mb-1">Visit Us</p>
                    <p className="text-xl font-bold">Enugu, Nigeria</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <a 
                    href="https://wa.me/2348001234567" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-14 h-14 bg-brand-green/20 rounded-2xl flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-all duration-300 shadow-lg shadow-brand-green/10"
                  >
                    <MessageCircle className="w-6 h-6" />
                  </a>
                  <div>
                    <p className="text-sm text-white/50 uppercase tracking-widest mb-1">WhatsApp</p>
                    <p className="text-xl font-bold">+234 800 123 4567</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-xl rounded-3xl p-10 text-slate-900 shadow-2xl border border-white/50"
            >
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-2">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-2">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all" placeholder="Tell us about your project..."></textarea>
                </div>
                <button className="w-full py-4 bg-brand-green text-white font-bold rounded-xl hover:bg-brand-green/90 transition-colors shadow-lg shadow-brand-green/20">
                  Submit Inquiry
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[450px] w-full relative overflow-hidden">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126932.123456789!2d7.45!3d6.45!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1044a3d879c4d9ad%3A0x81039423652d7d0!2sEnugu!5e0!3m2!1sen!2sng!4v1711966000000!5m2!1sen!2sng" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.1)]" />
      </section>

      {/* Floating WhatsApp */}
      <motion.a
        href="https://wa.me/2348001234567"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-[#25D366]/40 group"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-4 px-4 py-2 bg-white text-slate-900 text-sm font-bold rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-slate-100">
          Chat with us
        </span>
      </motion.a>

      {/* Footer */}
      <footer className="py-12 bg-slate-950 text-white/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2 opacity-60">
            <Paintbrush className="w-5 h-5 text-brand-green" />
            <span className="font-display font-bold text-lg text-white">SAMVAS <span className="text-brand-green">PAINTS</span></span>
          </div>
          
          <p className="text-sm">© 2026 Samvas Paints Nigeria. All rights reserved.</p>
          
          <div className="flex gap-6">
            {["Facebook", "Instagram", "LinkedIn"].map(social => (
              <a key={social} href="#" className="text-sm hover:text-white transition-colors">{social}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
