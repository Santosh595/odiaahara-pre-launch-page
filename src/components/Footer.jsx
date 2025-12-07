import React from "react";

function Footer() {
  return (
    <>
      {/* FontAwesome CDN */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />

      <footer className="relative z-10 w-full max-w-5xl mx-auto py-8 px-4 text-center text-gray-600 text-sm">
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8">

          <span>© ODIAAHARA</span>
          <span className="hidden sm:inline">|</span>

          {/* Location */}
          <a
            href="https://www.google.com/maps/dir//Ground+Floor,+Rajmahal+square,+Back+Side+of+Sreeleathers,+Plot+No-+41,+Janpath+Rd,+Ashok+Nagar,+Bhubaneswar,+Odisha+751009/@18.6002675,73.760768,3758m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x3a19a719d183dc89:0x12c68d294b286560!2m2!1d85.8381814!2d20.2624601!5m1!1e2?entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#8C6E4D] transition"
          >
            <i className="fa-solid fa-location-dot text-base"></i>
            <span>View Location</span>
          </a>

          <span className="hidden sm:inline">|</span>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/odi.aahara"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#8C6E4D] transition"
          >
            <i className="fa-brands fa-instagram text-base"></i>
            <span>@odiaahara</span>
          </a>

          <span className="hidden sm:inline">|</span>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/people/OdiAahara/61584825746985/?rdid=Ggk57L2YWWr6KcUg&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1AEYJp9SeZ%2F"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#8C6E4D] transition"
          >
            <i className="fa-brands fa-facebook text-base"></i>
            <span>Odiaahara</span>
          </a>

          <span className="hidden sm:inline">|</span>

          {/* Phone */}
          <a
            href="tel:+919999999999"
            className="flex items-center gap-2 hover:text-[#8C6E4D] transition"
          >
            <i className="fa-solid fa-phone text-base"></i>
            <span>+91 82608 26089</span>
          </a>

          <span className="hidden sm:inline">|</span>

          {/* Email */}
          <a
            href="mailto:contact@odiaahara.com"
            className="flex items-center gap-2 hover:text-[#8C6E4D] transition"
          >
            <i className="fa-solid fa-envelope text-base"></i>
            <span>connect@odiaahara.com</span>
          </a>

        </div>
      </footer>
    </>
  );
}

export default Footer;
