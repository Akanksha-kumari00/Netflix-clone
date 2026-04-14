function Footer() {
  return (
    <div className="bg-black text-gray-400 py-16">
      
      {/* Container */}
      <div className="max-w-[1200px] mx-auto px-6">

        <div className="mb-8 underline">
          Questions? Contact us.
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm underline">
          
          <ul className="space-y-2">
            <li>FAQ</li>
            <li>Help Center</li>
            <li>Account</li>
            <li>Media</li>
          </ul>

          <ul className="space-y-2">
            <li>FAQ</li>
            <li>Help Center</li>
            <li>Account</li>
            <li>Media</li>
          </ul>

          <ul className="space-y-2">
            <li>FAQ</li>
            <li>Help Center</li>
            <li>Account</li>
            <li>Media</li>
          </ul>

          <ul className="space-y-2">
            <li>FAQ</li>
            <li>Help Center</li>
            <li>Account</li>
            <li>Media</li>
          </ul>

        </div>

        {/* Language */}
        <div className="mt-8">
          <select className="text-white border border-gray-500 py-1 px-4 rounded bg-black">
            <option className="text-black">English</option>
            <option className="text-black">Arabic</option>
          </select>
        </div>

        {/* Bottom */}
        <div className="mt-8 text-sm">
          <div className="mb-2">Netflix India</div>
          <div className="text-xs">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.
            <span className="text-blue-500 underline ml-1">Learn more</span>
          </div>
        </div>

      </div>
    </div>
  );
}
export default Footer;