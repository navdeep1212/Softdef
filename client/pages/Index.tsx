import { useState } from "react";
import { Link } from "react-router-dom";

const topSellingPlants = [
  {
    id: 1,
    name: "Aglaonema plant",
    desc: "The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage",
    price: "Rs. 300/-",
    img: "c8eb5b1abede1308e0eaf899d1f7faae62a0c2f6 (1).png",
  },
  {
    id: 2,
    name: "Plantain Lilies",
    desc: "Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of sizes",
    price: "Rs. 380/-",
    img: "b48312dbddc890f7f35ef3964ae1e7900b89782c.png",
  },
  {
    id: 3,
    name: "Cactus",
    desc: "It is known for their ability to thrive in arid environments.",
    price: "Rs. 250/-",
    img: "6d90916507b2b3030961c99c6af0ebac97b86c78.png",
  },
  {
    id: 4,
    name: "Swiss cheese Plant",
    desc: "It is a popular tropical houseplant known for its distinctive, perforated leaves",
    price: "Rs. 400/-",
    img: "5196aba58f7006d90ec0712ac1d01688cde1a537.png?width=918",
  },
  {
    id: 5,
    name: "Sanseveria plant",
    desc: "It is a popular indoor plant admired for its striking appearance and low-maintenance nature.",
    price: "Rs. 450/-",
    img: "eb0351a5771ed55c7f3454bcce697dfe63237769.png",
  },
  {
    id: 6,
    name: "Agave plant",
    desc: "The Agave plant belongs to a genus of succulent plants known for their striking rosettes of thick, fleshy leaves and architectural forms.",
    price: "Rs. 359/-",
    img: "444fba49a2674d2262c5455bcc501cb91b314490.png",
  },
];

const reviews = [
  {
    id: 1,
    name: "Shelly Russel",
    stars: 5,
    text: "Just got my hands on some absolutely stunning plants, and I couldn't be happier!",
    initials: "SR",
    color: "#e8c46b",
  },
  {
    id: 2,
    name: "Lula Rolfson",
    stars: 5,
    text: "Each one has its own unique charm and personality, and it's already brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.",
    initials: "LR",
    color: "#7ec8a0",
  },
  {
    id: 3,
    name: "Carol Huels",
    stars: 5,
    text: "It's like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!",
    initials: "CH",
    color: "#f4a26d",
  },
];

function SectionTitle({ children }: { children: string }) {
  return (
    <div className="flex items-end justify-center gap-4 mb-12">
      <svg
        className="hidden sm:block flex-shrink-0"
        width="62"
        height="67"
        viewBox="0 0 62 67"
        fill="none"
      >
        <path
          opacity="0.5"
          d="M0 4V47C0 58.0457 8.9543 67 20 67H61.5"
          stroke="url(#g1)"
          strokeWidth="5"
        />
        <defs>
          <linearGradient id="g1" x1="61" y1="67" x2="-7" y2="-2" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FBD300" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
        </defs>
      </svg>
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl xl:text-[55px] font-semibold text-white text-center leading-tight"
        style={{
          textShadow:
            "0 4px 8px rgba(0,0,0,0.36), 0 12px 30px rgba(0,0,0,0.27), 0 20px 50px rgba(0,0,0,0.20)",
          fontFamily: "Inter, sans-serif",
        }}
      >
        {children}
      </h2>
      <svg
        className="hidden sm:block flex-shrink-0"
        width="62"
        height="67"
        viewBox="0 0 62 67"
        fill="none"
      >
        <path
          opacity="0.5"
          d="M61.5 66.9995V23.9995C61.5 12.9538 52.5457 3.99952 41.5 3.99952L0 3.99952"
          stroke="url(#g2)"
          strokeWidth="5"
        />
        <defs>
          <linearGradient id="g2" x1="0" y1="4" x2="68" y2="73" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FBD300" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 34 34" fill="none">
          {i < count ? (
            <path
              d="M17 1L21.39 11.26L32.71 12.27L24.17 19.64L26.78 30.73L17 24.99L7.22 30.73L9.83 19.64L1.29 12.27L12.61 11.26L17 1Z"
              fill="#FFF84E"
            />
          ) : (
            <path
              d="M17 1L21.39 11.26L32.71 12.27L24.17 19.64L26.78 30.73L17 24.99L7.22 30.73L9.83 19.64L1.29 12.27L12.61 11.26L17 1Z"
              fill="white"
              fillOpacity="0.3"
            />
          )}
        </svg>
      ))}
    </div>
  );
}

function CartIcon({ size = 24 }: { size?: number }) {
  return (
    <img
      src="0cc12c30ffef0466f2779edadcefe9250d10e34e.png?width=68"
      alt="cart"
      width={size}
      height={size}
    />
  );
}

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className="min-h-screen text-white overflow-x-hidden"
      style={{ background: "#1B2316", fontFamily: "Inter, sans-serif" }}
    >
      {/* ─── NAVBAR ─── */}
      <header className="relative z-50 flex items-center justify-between px-5 sm:px-8 lg:px-10 py-4 lg:py-5">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 flex-shrink-0">
          <img
            src="5e88b52117aa40baa6a96e43b5c4e57858edaa47.png?width=96"
            alt="FloraVision logo"
            className="w-10 h-10 sm:w-12 sm:h-12"
          />
          <span
            className="text-white font-black text-xl sm:text-2xl opacity-75"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            FloraVision.
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-12">
          {(["Home", "Plants Type", "More", "Contact"] as const).map((item) => (
            <div key={item} className="relative group">
              <Link
                to="/"
                className="text-white flex items-center gap-1"
                style={{ fontFamily: "'Indie Flower', cursive", fontSize: "22px" }}
              >
                {item}
                {item === "Plants Type" && (
                  <svg width="12" height="7" viewBox="0 0 12 7" fill="none" className="ml-1">
                    <path d="M6 7L0.803847 1.75L11.1962 1.75L6 7Z" fill="white" />
                  </svg>
                )}
              </Link>
            </div>
          ))}
        </nav>

        {/* Right icons */}
        <div className="flex items-center gap-5 lg:gap-6">
          <button className="opacity-75 hover:opacity-100 transition-opacity hidden sm:block">
            <img
              src="743cbcfb287217bc1d51247b1ef3fbccb15f8b6c.png?width=52"
              alt="search"
              className="w-6 h-6"
            />
          </button>
          <button className="opacity-75 hover:opacity-100 transition-opacity hidden sm:block">
            <img
              src="0cc12c30ffef0466f2779edadcefe9250d10e34e.png?width=52"
              alt="bag"
              className="w-6 h-6"
            />
          </button>
          {/* Hamburger */}
          <button
            className="flex flex-col gap-[5px] cursor-pointer lg:flex"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="menu"
          >
            <span className="block w-7 h-[2px] bg-white rounded-full" />
            <span className="block w-5 h-[2px] bg-white rounded-full ml-auto" />
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div
            className="absolute top-full left-0 right-0 lg:hidden z-50 px-5 py-6 flex flex-col gap-4"
            style={{
              background: "rgba(27,35,22,0.97)",
              backdropFilter: "blur(12px)",
              borderTop: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            {["Home", "Plants Type", "More", "Contact"].map((item) => (
              <Link
                key={item}
                to="/"
                className="text-white text-xl py-1"
                style={{ fontFamily: "'Indie Flower', cursive" }}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* ─── TOP SECTIONS BACKGROUND WRAPPER ─── */}
      <div className="relative w-full">
        {/* Shared Background image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="background.jpg"
            alt="forest background"
            className="w-full h-full object-cover object-center"
          />
          {/* Main gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(27,35,22,0.85) 0%, rgba(27,35,22,0.5) 0%, rgba(27,35,22,0.2) 0%)",
            }}
          />
          {/* Bottom fade into solid color */}
          <div
            className="absolute bottom-0 left-0 right-0 h-64"
            style={{
              background: "linear-gradient(to bottom, transparent, #1B2316)",
            }}
          />
        </div>

        {/* ─── HERO ─── */}
        <section className="relative z-10 min-h-[85vh]">
          <div className="relative z-10 max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-10 pt-8 pb-16 lg:pb-24 flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
            {/* Left content */}
            <div className="flex-1 flex flex-col justify-center">
              <h1
                className="font-semibold text-white leading-tight mb-4"
                style={{
                  fontSize: "clamp(3rem, 8vw, 7.375rem)",
                  opacity: 0.9,
                }}
              >
                Earth's Exhale
              </h1>
              <p
                className="text-white/75 font-medium mb-8 max-w-2xl"
                style={{ fontSize: "clamp(1rem, 1.5vw, 1.4375rem)" }}
              >
                "Earth Exhale" symbolizes the purity and vitality of the Earth's
                natural environment and its essential role in sustaining life.
              </p>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                {/* Buy Now */}
                <button
                  className="flex items-center gap-0 hover:opacity-80 transition-opacity"
                  style={{
                    border: "2px solid white",
                    borderRadius: "12px",
                    padding: "14px 28px",
                    fontSize: "clamp(1rem, 1.5vw, 1.375rem)",
                    color: "rgba(255,255,255,0.75)",
                    background: "transparent",
                    cursor: "pointer",
                  }}
                >
                  Buy Now
                </button>

                {/* Live Demo */}
                <button
                  className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  <div
                    className="relative flex items-center justify-center"
                    style={{
                      width: "60px",
                      height: "60px",
                      border: "2px solid white",
                      borderRadius: "50%",
                      flexShrink: 0,
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 34 34" fill="none">
                      <path
                        opacity="0.75"
                        d="M29.5 14.4019C31.5 15.5566 31.5 18.4434 29.5 19.5981L13 29.1244C11 30.2791 8.5 28.8357 8.5 26.5263L8.5 7.47372C8.5 5.16432 11 3.72094 13 4.87564L29.5 14.4019Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                  <span
                    className="text-white"
                    style={{
                      fontFamily: "'Indie Flower', cursive",
                      fontSize: "clamp(1rem, 1.5vw, 1.5625rem)",
                    }}
                  >
                    Live Demo...
                  </span>
                </button>
              </div>
            </div>

            {/* Hero Card */}
            <div className="flex-shrink-0 flex justify-center lg:justify-end w-full lg:w-auto mt-32 lg:mt-32 xl:mr-16">
              <div
                className="relative w-[340px] flex flex-col items-center"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1.5px solid rgba(255,255,255,0.3)",
                  borderRadius: "48px",
                  padding: "24px 32px 32px 32px",
                  backdropFilter: "blur(12px)",
                  boxShadow: "0 30px 60px rgba(0,0,0,0.25)"
                }}
              >
                {/* Image */}
                <div className="relative w-full flex justify-center" style={{ marginTop: "-180px", marginBottom: "24px" }}>
                  <img
                    src="c8eb5b1abede1308e0eaf899d1f7faae62a0c2f6 (1).png"
                    alt="Aglaonema plant"
                    className="w-[360px] max-w-none object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Card Content */}
                <div className="w-full flex flex-col">
                  <span className="text-white/60 font-medium text-[15px] mb-1 font-inter">
                    Indoor Plant
                  </span>

                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-white font-medium text-[28px] tracking-wide font-inter">
                      Aglaonema  plant
                    </h3>
                    <button className="text-white hover:text-white/70 transition-colors ml-2">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </button>
                  </div>

                  <button
                    className="w-[130px] hover:bg-white/10 transition-colors"
                    style={{
                      border: "1.5px solid rgba(255,255,255,0.9)",
                      borderRadius: "10px",
                      padding: "8px 0",
                      color: "white",
                      fontSize: "16px",
                      fontWeight: 500,
                      background: "transparent",
                      cursor: "pointer",
                    }}
                  >
                    Buy Now
                  </button>

                  {/* Pagination */}
                  <div className="flex items-center justify-center gap-2 mt-8">
                    <div className="w-6 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Review card */}
          <div className="relative z-10 max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-10 pb-10">
            <div
              className="w-full max-w-sm sm:max-w-md"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.8)",
                borderRadius: "40px",
                backdropFilter: "blur(8.5px)",
                padding: "24px 28px",
              }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 text-lg font-bold text-[#1B2316]"
                  style={{ background: "#d4a96a" }}
                >
                  RH
                </div>
                <div>
                  <p className="text-white font-semibold text-lg">Ronnie Hamill</p>
                  <div className="flex gap-1 mt-1">
                    {[1, 2, 3, 4].map((i) => (
                      <svg key={i} width="16" height="16" viewBox="0 0 34 34" fill="none">
                        <path
                          d="M17 1L21.39 11.26L32.71 12.27L24.17 19.64L26.78 30.73L17 24.99L7.22 30.73L9.83 19.64L1.29 12.27L12.61 11.26L17 1Z"
                          fill="#FFF84E"
                        />
                      </svg>
                    ))}
                    <svg width="16" height="16" viewBox="0 0 34 34" fill="none">
                      <path
                        d="M17 1L21.39 11.26L32.71 12.27L24.17 19.64L26.78 30.73L17 24.99L7.22 30.73L9.83 19.64L1.29 12.27L12.61 11.26L17 1Z"
                        fill="#FFF84E"
                        fillOpacity="0.4"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <p className="text-white/75 text-sm leading-relaxed">
                I can't express how thrilled I am with my new natural plants! They bring such a fresh
                and vibrant energy to my home.
              </p>
            </div>
          </div>
        </section>

        {/* ─── OUR TRENDY PLANTS ─── */}
        <section className="relative z-10 py-16 lg:py-24 px-5 sm:px-8 lg:px-10 max-w-[1600px] mx-auto">
          <SectionTitle>Our Trendy plants</SectionTitle>

          <div className="flex flex-col gap-32 lg:gap-40 mt-32 lg:mt-40">
            {/* Card 1 */}
            <div
              className="relative w-full max-w-[1200px] mx-auto overflow-visible flex items-center justify-end"
              style={{
                background: "rgba(255,255,255,0.05)",
                borderTop: "1px solid rgba(255,255,255,0.3)",
                borderLeft: "1px solid rgba(255,255,255,0.3)",
                borderBottom: "1px solid rgba(0,0,0,0.6)",
                borderRight: "1px solid rgba(0,0,0,0.6)",
                backdropFilter: "blur(15px)",
                borderRadius: "120px",
                minHeight: "300px",
                padding: "100px 5px",
                boxShadow: "inset 2px 2px 4px rgba(255,255,255,0.2), inset -2px -2px 4px rgba(0,0,0,0.7), 0 15px 40px rgba(0,0,0,0.3)"
              }}
            >
              {/* Image */}
              <div className="absolute left-[-10px] md:left-[-20px] lg:left-[-30px] bottom-[-10px] z-10 pointer-events-none">
                <img
                  src="b48312dbddc890f7f35ef3964ae1e7900b89782c.png?width=1202"
                  alt="Desk plant"
                  className="w-[400px] md:w-[460px] lg:w-[600px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 pointer-events-auto"
                  style={{ filter: "drop-shadow(0 40px 40px rgba(0,0,0,0.5))" }}
                />
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2 flex flex-col gap-4 relative z-10 lg:pl-16 xl:pl-24">
                <h3 className="text-white font-bold tracking-wide leading-tight" style={{ fontSize: "clamp(26px, 3vw, 32px)", fontFamily: "Inter, sans-serif" }}>
                  For Your Desks Decorations
                </h3>
                <p className="text-white/90 font-bold" style={{ fontSize: "14px", lineHeight: "1.8", maxWidth: "420px", fontFamily: "Inter, sans-serif" }}>
                  I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!
                </p>
                <p className="text-white font-bold mt-2" style={{ fontSize: "clamp(24px, 3vw, 32px)", fontFamily: "Inter, sans-serif" }}>
                  Rs. 599/-
                </p>
                <div className="flex items-center gap-5 mt-4">
                  <button
                    className="hover:bg-white/10 transition-colors font-semibold tracking-wide"
                    style={{
                      border: "1.5px solid white",
                      borderRadius: "12px",
                      padding: "10px 36px",
                      color: "white",
                      fontSize: "1.1rem",
                      background: "transparent",
                      cursor: "pointer",
                    }}
                  >
                    Explore
                  </button>
                  <button
                    className="flex items-center justify-center hover:bg-white/10 transition-colors"
                    style={{
                      width: "48px",
                      height: "48px",
                      border: "1.5px solid white",
                      borderRadius: "12px",
                      background: "transparent",
                      cursor: "pointer",
                      flexShrink: 0,
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                      <line x1="3" y1="6" x2="21" y2="6"></line>
                      <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div
              className="relative w-full max-w-[1250px] mx-auto overflow-visible flex items-center justify-start"
              style={{
                background: "rgba(255,255,255,0.05)",
                borderTop: "1px solid rgba(255,255,255,0.3)",
                borderLeft: "1px solid rgba(255,255,255,0.3)",
                borderBottom: "1px solid rgba(0,0,0,0.6)",
                borderRight: "1px solid rgba(0,0,0,0.6)",
                backdropFilter: "blur(15px)",
                borderRadius: "120px",
                minHeight: "300px",
                padding: "100px 5px",
                boxShadow: "inset 2px 2px 4px rgba(255,255,255,0.2), inset -2px -2px 4px rgba(0,0,0,0.7), 0 15px 40px rgba(0,0,0,0.3)"
              }}
            >
              {/* Content */}
              <div className="w-full md:w-1/2 flex flex-col gap-4 relative z-10 lg:pl-10">
                <h3 className="text-white font-bold tracking-wide leading-tight" style={{ fontSize: "clamp(24px, 3vw, 32px)", fontFamily: "Inter, sans-serif" }}>
                  For Your Desks Decorations
                </h3>
                <p className="text-white/90 font-bold" style={{ fontSize: "14px", lineHeight: "1.6", maxWidth: "420px", fontFamily: "Inter, sans-serif" }}>
                  The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming
                </p>
                <p className="text-white font-bold mt-2" style={{ fontSize: "clamp(24px, 3vw, 32px)", fontFamily: "Inter, sans-serif" }}>
                  Rs. 399/-
                </p>
                <div className="flex items-center gap-5 mt-4">
                  <button
                    className="hover:bg-white/10 transition-colors font-semibold tracking-wide"
                    style={{
                      border: "1.5px solid white",
                      borderRadius: "12px",
                      padding: "10px 36px",
                      color: "white",
                      fontSize: "1.1rem",
                      background: "transparent",
                      cursor: "pointer",
                    }}
                  >
                    Explore
                  </button>
                  <button
                    className="flex items-center justify-center hover:bg-white/10 transition-colors"
                    style={{
                      width: "48px",
                      height: "48px",
                      border: "1.5px solid white",
                      borderRadius: "12px",
                      background: "transparent",
                      cursor: "pointer",
                      flexShrink: 0,
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                      <line x1="3" y1="6" x2="21" y2="6"></line>
                      <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                  </button>
                </div>
              </div>

              {/* Image */}
              <div className="absolute right-[-10px] md:right-[-20px] lg:right-[-30px] bottom-[-10px] z-10 pointer-events-none">
                <img
                  src="95e728282f4fb901ee2edc80783c2fbd7df490c2.png?width=1464"
                  alt="Desk plant 2"
                  className="w-[360px] md:w-[460px] lg:w-[600px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 pointer-events-auto"
                  style={{ filter: "drop-shadow(0 40px 40px rgba(0,0,0,0.5))" }}
                />
              </div>
            </div>
          </div>
        </section>
      </div> {/* End background wrapper */}

      {/* ─── OUR TOP SELLING PLANTS ─── */}
      <section className="py-16 lg:py-24 px-5 sm:px-8 lg:px-10 max-w-[1600px] mx-auto">
        <SectionTitle>Our Top Selling Plants</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-32 mt-36">
          {topSellingPlants.map((plant) => (
            <div
              key={plant.id}
              className="relative w-full flex flex-col group overflow-visible"
              style={{
                background: "rgba(255,255,255,0.05)",
                borderTop: "1px solid rgba(255,255,255,0.3)",
                borderLeft: "1px solid rgba(255,255,255,0.3)",
                borderBottom: "1px solid rgba(0,0,0,0.6)",
                borderRight: "1px solid rgba(0,0,0,0.6)",
                borderRadius: "40px",
                backdropFilter: "blur(12px)",
                padding: "32px",
                boxShadow: "inset 2px 2px 4px rgba(255,255,255,0.2), inset -2px -2px 4px rgba(0,0,0,0.7), 0 15px 40px rgba(0,0,0,0.3)",
              }}
            >
              {/* Cutout */}
              <div
                className="absolute pointer-events-none"
                style={{
                  top: "-2px",
                  left: "32px",
                  right: "32px",
                  height: "18px",
                  background: "#1B2316",
                  borderRadius: "0 0 50% 50% / 0 0 100% 100%",
                  borderBottom: "1px solid rgba(255,255,255,0.3)",
                  boxShadow: "0 1px 3px rgba(255,255,255,0.15)",
                  zIndex: 0,
                }}
              />
              {/* Image */}
              <div className="w-full flex justify-center pointer-events-none" style={{ marginTop: "-160px", marginBottom: "20px" }}>
                <img
                  src={plant.img}
                  alt={plant.name}
                  className="w-[260px] md:w-[300px] h-[320px] object-contain drop-shadow-2xl group-hover:-translate-y-4 transition-transform duration-500 pointer-events-auto"
                  style={{ filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.4))" }}
                />
              </div>

              {/* Card Content */}
              <div className="flex flex-col gap-3">
                <h4 className="text-white/90 font-medium text-[24px] tracking-wide font-inter">
                  {plant.name}
                </h4>
                <p className="text-white/60 text-[14px] leading-relaxed font-inter min-h-[60px]">
                  {plant.desc}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-white font-medium text-[24px] tracking-wide font-inter">
                    {plant.price}
                  </span>
                  <button
                    className="flex items-center justify-center hover:bg-white/10 transition-colors"
                    style={{
                      width: "44px",
                      height: "44px",
                      border: "1px solid rgba(255,255,255,0.4)",
                      borderRadius: "12px",
                      background: "transparent",
                      cursor: "pointer",
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                      <line x1="3" y1="6" x2="21" y2="6"></line>
                      <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CUSTOMER REVIEW ─── */}
      <section className="py-16 lg:py-24 px-5 sm:px-8 lg:px-10 max-w-[1600px] mx-auto">
        <SectionTitle>Customer Review</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="relative flex flex-col gap-4 overflow-visible"
              style={{
                background: "rgba(255,255,255,0.05)",
                borderTop: "1px solid rgba(255,255,255,0.3)",
                borderLeft: "1px solid rgba(255,255,255,0.3)",
                borderBottom: "1px solid rgba(0,0,0,0.6)",
                borderRight: "1px solid rgba(0,0,0,0.6)",
                borderRadius: "40px",
                backdropFilter: "blur(12px)",
                padding: "32px",
                boxShadow: "inset 2px 2px 4px rgba(255,255,255,0.2), inset -2px -2px 4px rgba(0,0,0,0.7), 0 15px 40px rgba(0,0,0,0.3)",
              }}
            >
              {/* Cutout */}
              <div
                className="absolute pointer-events-none"
                style={{
                  top: "-2px",
                  left: "40px",
                  right: "40px",
                  height: "18px",
                  background: "#1B2316",
                  borderRadius: "0 0 50% 50% / 0 0 100% 100%",
                  borderBottom: "1px solid rgba(255,255,255,0.3)",
                  boxShadow: "0 1px 3px rgba(255,255,255,0.15)",
                  zIndex: 0,
                }}
              />
              <div className="flex items-center gap-4 relative z-10">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold text-[#1B2316] flex-shrink-0"
                  style={{ background: review.color }}
                >
                  {review.initials}
                </div>
                <div>
                  <p className="text-white font-semibold text-lg">{review.name}</p>
                  <StarRating count={review.stars} />
                </div>
              </div>
              <p className="text-white/75 text-sm leading-relaxed">{review.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── OUR BEST O2 ─── */}
      <section className="py-12 lg:py-24 px-5 sm:px-8 lg:px-10 max-w-[1400px] mx-auto">
        <div
          className="relative w-full overflow-visible flex items-center justify-end"
          style={{
            background: "rgba(255,255,255,0.05)",
            borderTop: "1px solid rgba(255,255,255,0.3)",
            borderLeft: "1px solid rgba(255,255,255,0.3)",
            borderBottom: "1px solid rgba(0,0,0,0.6)",
            borderRight: "1px solid rgba(0,0,0,0.6)",
            borderRadius: "60px",
            padding: "80px 80px",
            boxShadow: "inset 2px 2px 4px rgba(255,255,255,0.2), inset -2px -2px 4px rgba(0,0,0,0.7), 0 15px 40px rgba(0,0,0,0.3)",
          }}
        >
          {/* Image */}
          <div className="absolute left-[-20px] md:left-[-40px] lg:left-[-80px] bottom-[-20px] z-10 pointer-events-none">
            <img
              src="c8eb5b1abede1308e0eaf899d1f7faae62a0c2f6 (1).png"
              alt="O2 Plant Collection"
              className="w-[400px] md:w-[500px] lg:w-[750px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 pointer-events-auto"
              style={{ filter: "drop-shadow(0 40px 40px rgba(0,0,0,0.5))" }}
            />
          </div>

          {/* Content */}
          <div className="w-full lg:w-[55%] flex flex-col gap-6 lg:gap-8 relative z-10 lg:pl-10">
            <h2
              className="text-white font-semibold leading-[1.1]"
              style={{ fontSize: "clamp(2rem, 3vw, 3rem)", fontFamily: "Inter, sans-serif" }}
            >
              We Have Small And Best O2 Plants Collection's
            </h2>

            <div className="flex flex-col gap-5 text-white/75 font-medium leading-relaxed" style={{ fontSize: "clamp(1rem, 1.2vw, 1.15rem)", fontFamily: "Inter, sans-serif" }}>
              <p>
                Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.
              </p>
              <p>
                Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-4 gap-6">
              <button
                className="hover:bg-white/10 transition-colors font-semibold tracking-wide"
                style={{
                  border: "1px solid rgba(255,255,255,0.5)",
                  borderRadius: "12px",
                  padding: "10px 36px",
                  color: "white",
                  fontSize: "1.1rem",
                  background: "transparent",
                  cursor: "pointer",
                }}
              >
                Explore
              </button>

              <div className="flex items-center gap-6 text-white/80 font-semibold" style={{ letterSpacing: "0.05em" }}>
                <button className="hover:text-white transition-colors cursor-pointer text-xl" aria-label="Previous">&lt;</button>
                <span className="text-sm tracking-wider">01/04</span>
                <button className="hover:text-white transition-colors cursor-pointer text-xl" aria-label="Next">&gt;</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer
        className="mt-12 px-5 sm:px-8 lg:px-16 py-14 lg:py-20"
        style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="5e88b52117aa40baa6a96e43b5c4e57858edaa47.png?width=188"
                alt="FloraVision"
                className="w-16 h-16"
                style={{
                  boxShadow:
                    "0 100px 80px 0 rgba(0,0,0,0.17), 0 26px 21px 0 rgba(0,0,0,0.11)",
                }}
              />
              <span
                className="text-white font-black text-3xl opacity-75"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                FloraVision.
              </span>
            </Link>
            <p className="text-white font-medium leading-relaxed" style={{ fontSize: "clamp(1rem, 1.3vw, 1.2rem)" }}>
              "From lush indoor greens to vibrant outdoor blooms, our plants are crafted to thrive
              and elevate your living environment."
            </p>
            <div className="flex gap-6 mt-2">
              {["FB", "TW", "LI"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-white font-extrabold text-xl hover:text-yellow-300 transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-extrabold text-xl sm:text-2xl mb-2">Quick Link's</h4>
            {["Home", "Type's Of plant's", "Contact", "Privacy"].map((link) => (
              <Link
                key={link}
                to="/"
                className="text-white underline font-medium hover:text-yellow-300 transition-colors"
                style={{ fontSize: "clamp(1rem, 1.2vw, 1.15rem)" }}
              >
                {link}
              </Link>
            ))}
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-extrabold text-xl sm:text-2xl mb-2">For Every Update.</h4>
            <div
              className="flex items-center overflow-hidden"
              style={{
                border: "2px solid white",
                borderRadius: "8px",
              }}
            >
              <input
                type="email"
                placeholder="Enter Email"
                className="flex-1 bg-transparent text-white placeholder-white/75 px-4 py-4 outline-none"
                style={{ fontSize: "clamp(0.9rem, 1.1vw, 1.1rem)", fontFamily: "Inter, sans-serif" }}
              />
              <button
                className="text-black font-bold uppercase px-5 py-4 flex-shrink-0 hover:bg-yellow-300 transition-colors"
                style={{
                  background: "white",
                  fontSize: "clamp(0.8rem, 0.9vw, 0.9rem)",
                  letterSpacing: "0.05em",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Subscribe
              </button>
            </div>
            <p className="text-white font-medium mt-4" style={{ fontSize: "clamp(0.85rem, 1vw, 1rem)" }}>
              FloraVision © all right reserve
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
