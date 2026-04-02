import { motion } from 'framer-motion';

const HelpSection = () => {
  return (
    <section id="faqs" className="relative py-24 px-8 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-20">
        <div className="order-2 lg:order-1 space-y-10 z-10">
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-[64px] font-display leading-[1.05] tracking-tight"
          >
            <span className="text-highlight-green">See</span> how we can<br />
            help you <span className="relative">
              progress
              <div className="absolute -bottom-1 left-0 right-0 h-1 bg-orange-400 rounded-full"></div>
            </span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-600 text-sm md:text-base max-w-md leading-relaxed font-medium"
          >
            We add a layer of fearless insights and action that allows change 
            makers to accelerate their progress in areas such as brand, design, 
            digital, comms and social research.
          </motion.p>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col space-y-2 group cursor-pointer w-fit no-underline"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 group-hover:text-black transition-colors">Read more</span>
            <div className="w-16 h-[1.5px] bg-black group-hover:w-full transition-all duration-300"></div>
          </motion.a>
        </div>

        <div className="order-1 lg:order-2 relative flex justify-center lg:justify-end">
          {/* Triangular Decorative Shapes */}
          <div className="absolute top-0 -left-5 w-24 h-24 bg-red-400 opacity-80" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transform: 'rotate(-15deg)' }}></div>
          <div className="absolute -bottom-10 right-10 w-32 h-32 bg-red-400 opacity-80" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transform: 'rotate(20deg)' }}></div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full max-w-[450px] aspect-square rounded-full overflow-hidden shadow-2xl z-10 relative border-4 border-white"
          >
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" 
              alt="Team discussing strategy" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          {/* Background blur decoration */}
          <div className="absolute -bottom-20 right-0 w-64 h-64 bg-green-100/30 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default HelpSection;
