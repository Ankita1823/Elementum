import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Zap, Target, Users } from 'lucide-react';

const OfferSection = () => {
  const services = [
    {
      title: "Collaborative & partnership",
      description: "Office of multiple interest content",
      icon: <Users className="text-orange-500" size={24} />,
      color: "bg-orange-50"
    },
    {
      title: "We talk about our weight",
      description: "The hanger US Air force digital experimental",
      icon: <Zap className="text-purple-500" size={24} />,
      color: "bg-purple-50"
    },
    {
      title: "Piloting digital confidence",
      description: "Delta faucet content, social, digital",
      icon: <Target className="text-green-500" size={24} />,
      color: "bg-green-50"
    }
  ];

  const highlights = [
    "Pixel-perfect Design Execution",
    "Production-ready React Architecture",
    "Modern UI/UX Best Practices",
    "Full Responsive Optimization"
  ];

  return (
    <section id="services" className="relative py-32 px-8 max-w-7xl mx-auto overflow-hidden bg-white">
      {/* Background modern blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-blue-50 rounded-full blur-[120px] opacity-50 -z-10"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-green-50 rounded-full blur-[120px] opacity-50 -z-10"></div>

      <div className="flex flex-col lg:flex-row gap-24 items-start relative z-10">
        <div className="lg:w-1/2 space-y-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 bg-gray-100 rounded-full text-xs font-bold uppercase tracking-widest text-gray-600"
          >
            Our Expertise
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-[64px] font-display leading-[1.05] tracking-tight font-bold"
          >
            What we <span className="text-highlight-green">can</span><br />
            offer you!
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gray-600 text-sm md:text-base max-w-lg leading-relaxed font-medium"
          >
            We transform complex challenges into elegant digital solutions through a fusion of strategy, creativity, and technical excellence.
          </motion.p>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {highlights.map((item, idx) => (
              <motion.li 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-3 text-gray-700 font-semibold"
              >
                <CheckCircle2 className="text-[#B4FF4E]" size={20} />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="lg:w-1/2 w-full space-y-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-10 rounded-[32px] border border-gray-100 bg-white hover:border-[#B4FF4E] hover:shadow-[0_20px_60px_rgba(0,0,0,0.05)] transition-all duration-500 overflow-hidden cursor-pointer"
            >
              {/* Hover background effect */}
              <div className={`absolute top-0 right-0 w-32 h-32 ${service.color} rounded-bl-[100px] -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out -z-10`}></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
                <div className="flex-grow space-y-4">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${service.color} text-gray-800`}>
                      {service.icon}
                    </div>
                    <span className="text-[13px] font-bold text-gray-400 uppercase tracking-widest">
                      {service.description}
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-[36px] font-display font-bold tracking-tight text-gray-900 group-hover:text-black transition-colors">
                    {service.title}
                  </h3>
                </div>
                <div className="flex items-center justify-center w-16 h-16 rounded-full border border-gray-100 group-hover:bg-black group-hover:border-black transition-all duration-500 shrink-0">
                  <ArrowRight className="text-gray-300 group-hover:text-white group-hover:translate-x-1 transition-all duration-500" size={28} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
