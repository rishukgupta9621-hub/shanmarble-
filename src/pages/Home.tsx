import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Star, Shield, Clock, MapPin } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Luxury Marble Interior"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/90 via-zinc-900/70 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-amber-400 text-sm font-medium mb-6">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>#1 Marble Supplier & Installer</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
              Premium Marble & <span className="text-amber-400">Stone Solutions</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 mb-10 leading-relaxed max-w-xl">
              Transform your space with our exquisite collection of Italian marble, granite, and luxury stones. Expert installation and polishing services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/quote"
                className="bg-amber-500 text-zinc-900 px-8 py-4 rounded-sm font-semibold text-lg hover:bg-amber-400 transition-colors flex items-center justify-center gap-2"
              >
                Get a Free Quote <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/products"
                className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-sm font-semibold text-lg hover:bg-white/20 transition-colors flex items-center justify-center"
              >
                View Products
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features/Trust Bar */}
      <section className="bg-zinc-900 py-8 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-zinc-300">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-amber-500" />
              <div>
                <h3 className="font-semibold text-white">Premium Quality</h3>
                <p className="text-sm text-zinc-400">Imported Stones</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8 text-amber-500" />
              <div>
                <h3 className="font-semibold text-white">Expert Installers</h3>
                <p className="text-sm text-zinc-400">20+ Years Exp.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-amber-500" />
              <div>
                <h3 className="font-semibold text-white">On-Time Delivery</h3>
                <p className="text-sm text-zinc-400">Guaranteed</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-8 h-8 text-amber-500" />
              <div>
                <h3 className="font-semibold text-white">Nationwide</h3>
                <p className="text-sm text-zinc-400">Service Available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Summary */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-sm font-bold tracking-widest text-amber-500 uppercase mb-3">About Shan MarbleXpert</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 tracking-tight">Crafting Elegance in Every Stone</h3>
              <p className="text-lg text-zinc-600 mb-6 leading-relaxed">
                With over two decades of experience, Shan MarbleXpert has established itself as a premier destination for high-quality marble, granite, and luxury stones. We source directly from the finest quarries around the world.
              </p>
              <p className="text-zinc-600 mb-8 leading-relaxed">
                Our team of master craftsmen ensures flawless installation, polishing, and maintenance, bringing your architectural visions to life with precision and care.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Direct importers of Italian & Turkish Marble',
                  'State-of-the-art cutting & polishing machinery',
                  'Custom fabrication for countertops & stairs',
                  'Dedicated project management team'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-amber-500 shrink-0" />
                    <span className="text-zinc-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="inline-flex items-center gap-2 text-zinc-900 font-semibold hover:text-amber-500 transition-colors">
                Read Our Full Story <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-sm overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1615873968403-89e068629265?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Marble Craftsman"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-zinc-900 text-white p-8 rounded-sm shadow-xl hidden md:block">
                <div className="text-5xl font-bold text-amber-500 mb-2">20+</div>
                <div className="text-sm font-medium uppercase tracking-wider">Years of<br/>Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Summary */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-amber-500 uppercase mb-3">Our Services</h2>
            <h3 className="text-4xl font-bold text-zinc-900 mb-6 tracking-tight">Comprehensive Stone Solutions</h3>
            <p className="text-lg text-zinc-600">From material selection to final installation and maintenance, we provide end-to-end services for your projects.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Marble Supply',
                desc: 'Extensive collection of imported and local marble, granite, and exotic stones.',
                img: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb65?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
              },
              {
                title: 'Expert Installation',
                desc: 'Precision installation for flooring, wall cladding, countertops, and custom designs.',
                img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
              },
              {
                title: 'Polishing & Care',
                desc: 'Diamond polishing, crystallization, and restoration to bring back the original shine.',
                img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-shadow group"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold text-zinc-900 mb-3">{service.title}</h4>
                  <p className="text-zinc-600 mb-6">{service.desc}</p>
                  <Link to="/services" className="text-amber-600 font-semibold flex items-center gap-2 hover:text-amber-700 transition-colors">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-zinc-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1588880331179-bc9b93a8cb65?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center mix-blend-overlay"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ready to start your project?</h2>
          <p className="text-xl text-zinc-300 mb-10">Use our online price estimator or book a free site consultation with our experts today.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/quote"
              className="bg-amber-500 text-zinc-900 px-8 py-4 rounded-sm font-semibold text-lg hover:bg-amber-400 transition-colors"
            >
              Get Instant Quote
            </Link>
            <Link
              to="/contact"
              className="bg-transparent text-white border border-white/30 px-8 py-4 rounded-sm font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
