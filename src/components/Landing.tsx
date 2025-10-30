// src/components/Landing.tsx
import React, { useState } from "react";
import MoreInfo from "./MoreInfo";

interface Cliente {
  name: string;
  picture?: string;
}

interface Props {
  cliente?: Cliente;
}

const Landing: React.FC<Props> = ({ cliente }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const toggleDropdown = () => setShowDropdown(!showDropdown);

  const scrollToMoreInfo = () => {
    const section = document.getElementById("moreInfo");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section className="flex w-screen h-screen overflow-hidden">
        {/* Sidebar */}
        <aside className="flex flex-col justify-between w-64 bg-black border-r-[3px] border-[#d4af37] text-center items-center py-6">
          {/* Logo */}
          <div className="flex flex-col items-center">
            <img
              src="/img/acrilicas.png"
              alt="DerlyNails Logo"
              className="w-32 h-32 rounded-full shadow-lg mb-3 hover:scale-110 transition-transform duration-300"
            />
            <h2 className="text-[#d4af37] text-2xl font-semibold">
              DerlyNails
            </h2>
          </div>

          {/* Botones */}
          <div className="flex flex-col items-center w-full mt-4 space-y-4">
            <a
              href="https://www.google.com/maps?q=38.742573261844,-108.06937485833366"
              target="_blank"
              className="text-[#d4af37] border-2 border-[#d4af37] rounded-xl py-2 px-6 font-semibold hover:bg-[#d4af37] hover:text-black transition-all"
            >
              <i className="fas fa-map-marker-alt mr-2"></i>Location
            </a>

            <a
              href="tel:+19708072122"
              className="text-[#d4af37] border-2 border-[#d4af37] rounded-xl py-2 px-6 font-semibold hover:bg-[#d4af37] hover:text-black transition-all"
            >
              <i className="fas fa-phone-alt mr-2"></i>Contact
            </a>

            <a
              href="#"
              className="text-black border-2 border-black rounded-xl bg-[#d4af37] py-2 px-6 font-bold hover:bg-black hover:text-[#d4af37] transition-all"
            >
              <i className="fas fa-calendar-alt mr-2"></i>Reserve
            </a>
          </div>

          {/* Redes */}
          <div className="flex justify-center gap-6 text-2xl text-goldenrod mt-6">
            <a
              href="https://www.facebook.com/share/1DGK9YrzqT/"
              target="_blank"
              className="hover:text-blue-400 transition-colors"
            >
              <i className="fab fa-facebook"></i>
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              className="hover:text-pink-500 transition-colors"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="https://www.tiktok.com/@derly_terry?_t=ZS-8xb87ncqlSk&_r=1"
              target="_blank"
              className="hover:text-white transition-colors"
            >
              <i className="fab fa-tiktok"></i>
            </a>
          </div>
        </aside>

        {/* Main */}
        <main
          className="relative flex-1 w-full h-full bg-cover bg-center bg-no-repeat flex items-center justify-center"
          style={{
            backgroundImage: "url('/img/fondoMain.png')",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Contenido */}
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-10 px-8 w-full h-full">
            {/* Imagen principal */}
            <div className="w-[500px] h-[500px] bg-center bg-cover rounded-3xl shadow-[0_0_40px_rgba(212,175,55,0.7)] border-2 border-[#d4af37] overflow-hidden">
              <img
                src="/img/softGel.png"
                alt="Soft Gel"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Texto */}
            <div className="flex flex-col items-center text-center text-white space-y-4">
              {cliente ? (
                <div
                  className="relative cursor-pointer text-center"
                  onClick={toggleDropdown}
                >
                  <img
                    src={cliente.picture || "/img/default-avatar.png"}
                    alt="Avatar"
                    className="w-24 h-24 rounded-full border-2 border-[#d4af37] shadow-lg hover:scale-105 transition-transform"
                  />
                  <h3 className="text-[#d4af37] mt-2 text-xl font-semibold">
                    Hi, {cliente.name}!
                  </h3>

                  {showDropdown && (
                    <div className="absolute top-full mt-2 right-0 bg-black border border-[#d4af37] rounded-lg p-4 flex flex-col gap-2 w-44 z-10">
                      <a
                        href="/profile"
                        className="text-[#d4af37] border border-[#d4af37] rounded-md py-1 hover:bg-gray-800"
                      >
                        View profile
                      </a>
                      <button className="bg-red-600 hover:bg-red-800 text-white py-1 rounded-md">
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <a
                    href="/signIn"
                    className="bg-black text-[#d4af37] font-bold py-2 px-4 rounded-lg border-2 border-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all"
                  >
                    SIGN IN
                  </a>
                  <a
                    href="/signUp"
                    className="bg-black text-[#d4af37] font-bold py-2 px-4 rounded-lg border-2 border-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all"
                  >
                    SIGN UP
                  </a>
                </div>
              )}

              <h1 className="text-[#d4af37] text-5xl font-bold drop-shadow-[0_3px_8px_rgba(0,0,0,0.8)]">
                Welcome to DerlyNails!!
              </h1>
              <p className="max-w-md text-lg text-white/90">
                Discover the best beauty and nail art services. Our expert is
                here to pamper you with the latest trends and techniques.
              </p>
              <p className="max-w-md text-lg text-white/90">
                Whether you're looking for a classic manicure, trendy nail
                designs, or a stylist, we have it all. Join us for a day of
                beauty and personal care.
              </p>

              <div className="flex gap-4 mt-4">
                <a
                  href="/priceList"
                  className="bg-[#d4af37]/80 text-black font-bold py-2 px-4 rounded-lg shadow-lg hover:bg-[#d4af37] transition-all"
                >
                  Price List
                </a>
                <button
                  onClick={scrollToMoreInfo}
                  className="bg-[#d4af37]/80 text-black font-bold py-2 px-4 rounded-lg shadow-lg hover:bg-[#d4af37] transition-all"
                >
                  More Info
                </button>
              </div>
            </div>
          </div>
        </main>
      </section>

      <div id="moreInfo">
        <MoreInfo />
      </div>
    </>
  );
};

export default Landing;
