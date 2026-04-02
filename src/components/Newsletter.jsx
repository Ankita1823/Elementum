import { useState } from 'react';
import { motion } from 'framer-motion';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="bg-[#E4F4E4] py-32 px-8 overflow-hidden relative">
      <div className="max-w-4xl mx-auto text-center space-y-10 z-10 relative">
        {/* Decorative Squiggly Arrows Above Title */}
        <div className="flex justify-center -mb-4 opacity-60">
          <svg width="80" height="40" viewBox="0 0 80 40" fill="none" stroke="red" strokeWidth="1.5">
            <path d="M10,35 Q20,10 30,35 T50,35" />
            <path d="M15,30 L10,35 L15,40" fill="none" />
            <path d="M40,35 Q50,10 60,35 T80,35" />
            <path d="M45,30 L40,35 L45,40" fill="none" />
          </svg>
        </div>

        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-6xl md:text-[96px] font-display leading-[0.95] tracking-tight mb-4"
        >
          Subscribe to<br />
          our newsletter
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-600 text-[15px] md:text-base max-w-lg mx-auto leading-relaxed font-medium"
        >
          {status === 'success' 
            ? "Thank you for subscribing! Check your inbox soon." 
            : "To make your stay special and even more memorable"}
        </motion.p>

        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-6 py-4 rounded-full border-none focus:ring-2 focus:ring-black outline-none bg-white/80 backdrop-blur-sm shadow-sm transition-all"
            required
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={status === 'loading'}
            className="bg-black text-white px-12 py-4 rounded-full text-[13px] font-bold uppercase tracking-[0.2em] shadow-2xl hover:bg-gray-800 transition-all duration-300 disabled:opacity-50"
          >
            {status === 'loading' ? 'Sending...' : status === 'success' ? 'Subscribed!' : 'Subscribe Now'}
          </motion.button>
        </form>
      </div>

      {/* Decorative elements */}
      <motion.div
        animate={{ 
          scale: [1, 1.05, 1],
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity,
          ease: "easeInOut" 
        }}
        className="absolute top-1/2 right-[10%] w-24 h-48 bg-[#9B51E0] rounded-l-full opacity-80 hidden lg:block"
      ></motion.div>
      
      {/* Background squiggly lines */}
      <div className="absolute top-20 left-[5%] w-48 h-48 hidden lg:block opacity-10 text-red-600">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M0,50 Q25,0 50,50 T100,50" />
        </svg>
      </div>
    </section>
  );
};

export default Newsletter;
