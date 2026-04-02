import { motion } from 'framer-motion';

const Hero = () => {
  const avatars = [
    { id: 1, src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150', className: 'top-[10%] left-[2%] w-24 h-24' },
    { id: 2, src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150', className: 'top-[40%] left-[1%] w-20 h-20' },
    { id: 3, src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150', className: 'top-[70%] left-[5%] w-28 h-28' },
    { id: 4, src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150', className: 'top-[5%] right-[5%] w-24 h-24', label: 'Soumitra' },
    { id: 5, src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150', className: 'top-[35%] right-[1%] w-24 h-24' },
    { id: 6, src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150', className: 'top-[65%] right-[8%] w-28 h-28' },
    { id: 7, src: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=150&h=150', className: 'top-[42%] left-[15%] w-16 h-16' },
  ];

  return (
    <section id="home" className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-white">
      {/* Decorative Squiggly Left */}
      <div className="absolute top-[30%] left-[2%] w-12 h-24 text-red-400 opacity-60 hidden lg:block">
        <svg viewBox="0 0 40 100" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10,10 C30,30 0,60 20,90" />
          <path d="M20,10 C40,30 10,60 30,90" />
        </svg>
      </div>

      {/* Decorative Semi-circle Right */}
      <div className="absolute top-[30%] right-0 w-16 h-32 bg-[#9B51E0] rounded-l-full hidden lg:block opacity-80"></div>

      {/* Avatars Orbiting Side-wise */}
      {avatars.map((avatar) => (
        <motion.div
          key={avatar.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: avatar.id * 0.1 }}
          className={`absolute rounded-full shadow-lg hidden lg:block z-0 ${avatar.className}`}
        >
          <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white ring-4 ring-gray-50">
            <img src={avatar.src} alt="Team member" className="w-full h-full object-cover" />
          </div>
          {avatar.label && (
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-[10px] font-bold px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
              {avatar.label}
              <div className="absolute top-[90%] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-yellow-400"></div>
            </div>
          )}
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="max-w-5xl mx-auto z-10 relative py-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-display leading-[1.1] mb-12 tracking-tight font-bold"
        >
          The thinkers and<br />
          doers were <span className="text-highlight-pink">changing</span><br />
          the <span className="text-highlight-green">status</span> Quo with
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-xl mx-auto"
        >
          <div className="bg-white rounded-2xl p-6 md:p-8 text-sm md:text-base text-gray-600 leading-relaxed font-medium border border-gray-100 shadow-xl">
            We are a team of strategists, designers, communicators, researchers. Together, 
            we believe that progress only happens when you refuse to play things safe.
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
