const Footer = () => {
  return (
    <footer className="bg-[#E4F4E4] pt-24 pb-12 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 text-center md:text-left">
        <div className="space-y-8">
          <h3 className="text-xl font-bold font-display tracking-tight text-black">Company</h3>
          <div className="flex flex-col space-y-4">
            <a href="#home" className="text-[15px] font-medium text-gray-600 hover:text-black transition-colors">Home</a>
            <a href="#studio" className="text-[15px] font-medium text-gray-600 hover:text-black transition-colors">Studio</a>
            <a href="#services" className="text-[15px] font-medium text-gray-600 hover:text-black transition-colors">Service</a>
            <a href="#contact" className="text-[15px] font-medium text-gray-600 hover:text-black transition-colors">Contact</a>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-xl font-bold font-display tracking-tight text-black">Terms & Policies</h3>
          <div className="flex flex-col space-y-4">
            <a href="#" className="text-[15px] font-medium text-gray-600 hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="text-[15px] font-medium text-gray-600 hover:text-black transition-colors">Terms & Conditions</a>
            <a href="#" className="text-[15px] font-medium text-gray-600 hover:text-black transition-colors">Explore</a>
            <a href="#" className="text-[15px] font-medium text-gray-600 hover:text-black transition-colors">Accessibility</a>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-xl font-bold font-display tracking-tight text-black">Follow Us</h3>
          <div className="flex flex-col space-y-4">
            <a href="#" className="text-[15px] font-medium text-gray-600 hover:text-black transition-colors">Instagram</a>
            <a href="#" className="text-[15px] font-medium text-gray-600 hover:text-black transition-colors">LinkedIn</a>
            <a href="#" className="text-[15px] font-medium text-gray-600 hover:text-black transition-colors">YouTube</a>
            <a href="#" className="text-[15px] font-medium text-gray-600 hover:text-black transition-colors">Twitter</a>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-xl font-bold font-display tracking-tight text-black">Terms & Policies</h3>
          <div className="flex flex-col space-y-5">
            <p className="text-[15px] font-medium text-gray-600 leading-relaxed max-w-[200px] mx-auto md:mx-0">
              54988 Burton me, STE 20 Chicago, IL 60612
            </p>
            <p className="text-[15px] font-medium text-gray-600">(123) 456789000</p>
            <p className="text-[15px] font-medium text-gray-600">info@elementum.com</p>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-12 text-center">
        <p className="text-[13px] font-medium text-gray-400">©2023 Elementum. All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
