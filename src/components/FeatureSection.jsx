import { motion } from 'framer-motion';

const FeatureSection = () => {
  return (
    <section id="studio" className="relative py-32 px-8 max-w-7xl mx-auto overflow-hidden bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-20">
        <div className="order-2 lg:order-2 space-y-10 z-10">
          <motion.h2 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-[64px] font-display leading-[1.05] tracking-tight"
          >
            <span className="relative">
              Tomorrow
              <div className="absolute -bottom-1 left-0 right-0 h-1 bg-orange-400 rounded-full"></div>
            </span> should<br />
            be better than <span className="text-highlight-green">today</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-600 text-sm md:text-base max-w-md leading-relaxed font-medium"
          >
            We are a team of strategists, designers, communicators, researchers. 
            Together, we believe that progress only happens when you refuse 
            to play things safe.
          </motion.p>

          <motion.a
            href="#services"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col space-y-2 group cursor-pointer w-fit no-underline"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 group-hover:text-black transition-colors">Read more</span>
            <div className="w-16 h-[1.5px] bg-black group-hover:w-full transition-all duration-300"></div>
          </motion.a>
        </div>

        <div className="order-1 lg:order-1 relative flex justify-center lg:justify-start">
          {/* Triangular Decorative Shapes */}
          <div className="absolute -top-10 -left-10 w-24 h-24 bg-red-400 opacity-80" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transform: 'rotate(-15deg)' }}></div>
          <div className="absolute -bottom-10 right-20 w-32 h-32 bg-red-400 opacity-80" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transform: 'rotate(20deg)' }}></div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full max-w-[450px] aspect-square rounded-full overflow-hidden shadow-2xl z-10 relative border-4 border-white"
          >
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
              alt="Team collaborating" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
