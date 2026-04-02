import { motion } from 'framer-motion';

const TestimonialSection = () => {
  const avatars = [
    { id: 11, src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150', className: 'top-[5%] left-[15%] w-14 h-14' },
    { id: 12, src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150', className: 'top-[15%] right-[20%] w-16 h-16' },
    { id: 13, src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150', className: 'bottom-[15%] left-[10%] w-20 h-20' },
    { id: 14, src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150', className: 'bottom-[25%] right-[15%] w-14 h-14' },
    { id: 15, src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150', className: 'bottom-[5%] right-[10%] w-24 h-24 border-2 border-red-400' },
    { id: 16, src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150', className: 'top-[45%] left-[5%] w-12 h-12' },
    { id: 17, src: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=150&h=150', className: 'top-[65%] right-[5%] w-18 h-18' },
  ];

  return (
    <section className="relative py-40 px-8 max-w-7xl mx-auto overflow-hidden bg-gray-50/30">
      {/* Background radial gradients for depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(180,255,78,0.05)_0%,transparent_70%)] -z-10"></div>

      {/* Avatars Scattering Orbit */}
      {avatars.map((avatar) => (
        <motion.div
          key={avatar.id}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: (avatar.id - 10) * 0.1 }}
          className={`absolute rounded-full shadow-2xl hidden lg:block ${avatar.className}`}
        >
          <div className="w-full h-full rounded-full overflow-hidden border-4 border-white ring-8 ring-gray-100/50">
            <img src={avatar.src} alt="Client" className="w-full h-full object-cover" />
          </div>
        </motion.div>
      ))}

      <div className="max-w-4xl mx-auto text-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 inline-block px-4 py-1.5 bg-white rounded-full text-xs font-bold uppercase tracking-widest text-[#B4FF4E] shadow-sm border border-gray-100"
        >
          Testimonials
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-[84px] font-display leading-[0.95] mb-24 tracking-tighter font-bold"
        >
          What our <span className="text-highlight-green">customer</span><br />
          says <span className="relative inline-block mt-4">
            About Us
            <div className="absolute -bottom-2 left-0 right-0 h-2 bg-orange-400 rounded-full opacity-80"></div>
          </span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white border border-gray-100 rounded-[48px] p-12 md:p-28 shadow-[0_40px_100px_rgba(0,0,0,0.04)] relative"
        >
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-black rounded-3xl flex items-center justify-center text-white text-5xl font-serif shadow-2xl rotate-3">
            “
          </div>
          <p className="text-gray-700 text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto font-semibold italic">
            Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasn&apos;t used, which have also proved to be easy to use and reliable.
          </p>
          <div className="mt-12 flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#B4FF4E]">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150" alt="Client" className="w-full h-full object-cover" />
            </div>
            <div className="text-left">
              <h4 className="font-bold text-gray-900">Alex Thompson</h4>
              <p className="text-sm text-gray-500 font-medium tracking-wide">CEO, Digital Stream</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;
