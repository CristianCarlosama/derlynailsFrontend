// src/components/MoreInfo.tsx
import React, { useRef } from "react";

const MoreInfo: React.FC = () => {
  const moreInfoRef = useRef<HTMLDivElement>(null);

  const scrollToMoreInfo = () => {
    moreInfoRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat pb-20 pt-10"
      style={{ backgroundImage: "url('/img/fondoMainGold.png')" }}
    >
      {/* TARJETA PRINCIPAL */}
      <section
        className="flex flex-col md:flex-row items-center justify-center
                    bg-cover bg-center border-2 border-goldenrod rounded-2xl 
                    gap-12 max-w-5xl mx-auto shadow-lg mt-20 mb-12 p-10
                    min-h-[500px]"
        style={{ backgroundImage: "url('/img/fondoMain.png')" }}
      >
        {/* Imagen */}
        <div className="flex justify-center flex-1">
          <img
            src="/img/derly1.png"
            alt="Foto de Derly"
            className="rounded-2xl w-[360px] h-[360px] object-cover shadow-md border-2 border-goldenrod"
          />
        </div>

        {/* Texto */}
        <div className="flex flex-col justify-center flex-1 text-center md:text-left text-white px-6">
          <h2 className="text-5xl font-bold mb-2">
            <span className="text-goldenrod">DERLY</span> <span>NAILS</span>
          </h2>
          <h3 className="text-3xl text-goldenrod mb-6">THE COLORS</h3>

          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">
              We are a nail salon that offers a wide variety of services to make
              your nails look beautiful and healthy. Our team of professionals is
              dedicated to providing you with the best experience possible.
            </p>

            <p className="text-gray-300 leading-relaxed">
              We use only high-quality products and the latest techniques to
              ensure that your nails look their best. Whether you're looking for a
              classic manicure or a trendy nail art design, we have something for
              everyone.
            </p>

            <p className="text-gray-300 leading-relaxed">
              Visit us today and let us help you achieve the perfect nails!
            </p>
          </div>

          <div className="mt-8 flex justify-center md:justify-start">
            <button
              onClick={scrollToMoreInfo}
              className="bg-goldenrod text-black px-8 py-3 rounded-full font-semibold 
                          hover:bg-yellow-500 transition-transform transform hover:scale-105"
            >
              Certificate
            </button>
          </div>
        </div>
      </section>

      {/* TARJETAS DE SERVICIOS */}
      <div
        ref={moreInfoRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto mt-16"
      >
        {[...Array(4)].map((_, i) => (
          <section
            key={i}
            className="flex flex-col items-center bg-cover bg-center p-6 border-2 border-goldenrod rounded-2xl gap-6 shadow-lg text-center"
            style={{ backgroundImage: "url('/img/fondoMain.png')" }}
          >
            <div className="flex justify-center mb-4">
              <img
                src="/img/acrilicas.png"
                alt="Foto de uñas acrílicas"
                className="rounded-xl w-52 shadow-md border-2 border-goldenrod"
              />
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-1">
                <span className="text-goldenrod">ACRILICS</span> <span>NAILS</span>
              </h2>
              <h3 className="text-lg text-goldenrod mb-3">THE STYLES</h3>

              <p className="text-gray-300 mb-3 text-sm">
                Acrylic nails are a popular choice for those looking to enhance
                the appearance of their natural nails. Durable, elegant, and
                customizable for every style.
              </p>

              <a
                href="/priceList"
                className="text-goldenrod font-bold text-lg hover:scale-105 transition-transform"
              >
                Price List
              </a>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default MoreInfo;
