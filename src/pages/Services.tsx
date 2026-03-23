import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    id: 'supply',
    title: 'Marble & Stone Supply',
    desc: 'We source premium Italian marble, granite, onyx, and quartz from top quarries worldwide. Our extensive inventory ensures you find the perfect match for your design.',
    img: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb65?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'installation',
    title: 'Expert Installation',
    desc: 'Our certified installers handle flooring, wall cladding, kitchen countertops, and bathroom vanities with millimeter precision, ensuring seamless joints and perfect leveling.',
    img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'polishing',
    title: 'Polishing & Restoration',
    desc: 'Bring old, dull marble back to life. We offer diamond polishing, crystallization, stain removal, and crack repair to restore the mirror-like finish of your stone.',
    img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'custom',
    title: 'Custom Fabrication',
    desc: 'From intricate waterjet medallions to custom staircases and fireplaces, our CNC technology and master carvers can create bespoke stone pieces to your exact specifications.',
    img: 'https://images.unsplash.com/photo-1615873968403-89e068629265?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export default function Services() {
  return (
    <div className="py-20 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 tracking-tight">Our Services</h1>
          <p className="text-xl text-zinc-600">
            Comprehensive stone solutions tailored to your residential or commercial needs.
          </p>
        </motion.div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <div key={service.id} className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}>
              <div className="w-full md:w-1/2">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-[400px] object-cover rounded-sm shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-bold text-zinc-900 mb-4">{service.title}</h2>
                <p className="text-lg text-zinc-600 mb-8 leading-relaxed">{service.desc}</p>
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-2 bg-zinc-900 text-white px-6 py-3 rounded-sm font-medium hover:bg-amber-500 transition-colors"
                >
                  Request Service <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
