import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto text-center mb-20"
      >
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-zinc-900 mb-6 tracking-tight">About Shan MarbleXpert</h1>
        <p className="text-xl text-zinc-600 font-story italic">
          Delivering excellence in stone craftsmanship, built on trust and passion.
        </p>
      </motion.div>

      {/* Our History Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-24">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5"
        >
          <div className="relative">
            <div className="absolute -inset-4 border border-amber-200 rounded-sm transform -translate-x-2 -translate-y-2"></div>
            <img
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Our Workshop"
              className="relative rounded-sm shadow-2xl w-full h-[600px] object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 bg-zinc-900 text-white p-6 shadow-xl rounded-sm">
              <p className="font-serif text-2xl text-amber-500 italic">"Turning vision into reality"</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 lg:pl-8"
        >
          <h2 className="text-sm font-bold tracking-widest text-amber-500 uppercase mb-4">The Foundation</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-zinc-900 mb-8">Our History</h3>
          
          <div className="space-y-6 text-lg text-zinc-700 font-story leading-relaxed">
            <p>
              <span className="text-4xl font-serif text-amber-500 float-left mr-3 leading-none mt-1">A</span>ashish and Rishu, two passionate friends, came together with a shared vision to build a strong and trustworthy marble business. With the valuable guidance and experience of Aashish's father, they laid the foundation of Shan Marble with dedication, hard work, and a commitment to quality.
            </p>
            <p>
              At Shan Marble, we believe that every space deserves elegance and durability. Our goal is not just to supply marble, but to help our customers create beautiful and lasting environments. We carefully select high-quality materials and ensure that every product meets our standards of excellence.
            </p>
            <p>
              Customer satisfaction is at the heart of everything we do. We aim to build long-term relationships by offering honest advice, reliable service, and transparent dealings. Our dream is to make Shan Marble a name that people trust for quality, integrity, and professionalism.
            </p>
            <p className="font-medium text-zinc-900 border-l-4 border-amber-500 pl-6 my-8 italic">
              With a focus on continuous growth and improvement, we are dedicated to serving our customers better every day and turning their vision into reality.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Mission & Vision */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-zinc-900 text-white rounded-sm p-12 md:p-16 text-center max-w-5xl mx-auto shadow-2xl relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1588880331179-bc9b93a8cb65?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center mix-blend-overlay"></div>
        </div>
        
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-3xl font-serif font-bold text-amber-500 mb-4">Our Mission</h3>
            <p className="text-zinc-300 font-story text-lg leading-relaxed">
              To provide our clients with the highest quality stone products and unparalleled installation services, ensuring every space we touch becomes a testament to timeless elegance.
            </p>
          </div>
          <div>
            <h3 className="text-3xl font-serif font-bold text-amber-500 mb-4">Our Vision</h3>
            <p className="text-zinc-300 font-story text-lg leading-relaxed">
              To be the most trusted and innovative stone solutions provider globally, setting industry standards for craftsmanship, integrity, and sustainability.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
