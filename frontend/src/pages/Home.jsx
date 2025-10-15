// "use client"

// import { useEffect, useState } from "react"
// import { motion } from "framer-motion"
// import api from "../services/api"
// import React from "react"
// import AuctionCard from "../components/AuctionCard"
// import SneakerCard from "../components/SneakerCard"

// export default function Home() {
//   const [auctions, setAuctions] = useState([])
//   const [sneakers, setSneakers] = useState([])
//   const [currentIndex, setCurrentIndex] = useState(0)
//   const [cardsPerView, setCardsPerView] = useState(1)

//   // Responsive cards per view
//   useEffect(() => {
//     const updateCardsPerView = () => {
//       const width = window.innerWidth
//       if (width >= 1024) setCardsPerView(4)
//       else if (width >= 768) setCardsPerView(2)
//       else setCardsPerView(1)
//     }
//     updateCardsPerView()
//     window.addEventListener("resize", updateCardsPerView)
//     return () => window.removeEventListener("resize", updateCardsPerView)
//   }, [])

//   // Fetch live auctions
//   useEffect(() => {
//     api.get("/auctions")
//       .then(({ data }) => setAuctions(data))
//       .catch(err => console.error(err))
//   }, [])

//   // Fetch approved sneakers
//   useEffect(() => {
//     api.get("/sneakers")
//       .then(({ data }) => {
//         // Make sure image URLs are correct
//         const fixed = data.map((s) => {
//           const images = s.images.map((img) => {
//             let url = img.imageUrl
//             if (!url.startsWith("http") && !url.startsWith("/")) {
//               url = `/uploads/${url}`
//             }
//             return { ...img, imageUrl: url }
//           })
//           const primaryImage =
//             images.find((i) => i.isPrimary)?.imageUrl ||
//             images[0]?.imageUrl ||
//             "/placeholder.svg"
//           return { ...s, images, primaryImage }
//         })
//         setSneakers(fixed)
//       })
//       .catch(err => console.error(err))
//   }, [])

//   // Carousel navigation
//   const nextSlide = () =>
//     setCurrentIndex((prev) => (prev + cardsPerView) % sneakers.length)
//   const prevSlide = () =>
//     setCurrentIndex((prev) => (prev - cardsPerView + sneakers.length) % sneakers.length)

//   return (
//     <main className="max-w-6xl mx-auto p-4 space-y-10">
//       {/* Header */}
//       <section className="relative overflow-hidden rounded-2xl p-8 bg-gradient-to-br from-primary/20 via-card to-accent/10">
//         <motion.h1
//           initial={{ y: 14, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           className="text-3xl md:text-5xl font-extrabold text-pretty"
//         >
//           Explore Iconic Sneakers & Live Auctions
//         </motion.h1>
//         <motion.p
//           initial={{ y: 14, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ delay: 0.1 }}
//           className="mt-3 text-gray-300 max-w-2xl"
//         >
//           Real-time bidding and a collection of verified sneakers from top sellers.
//         </motion.p>
//       </section>

//       {/* Live Auctions */}
//       {auctions.length > 0 && (
//         <section>
//           <h2 className="text-xl font-semibold mb-4">Live Auctions</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//             {auctions.map(a => {
//               const sneaker = a.sneaker
//               if (!sneaker) return null
//               const primaryImage =
//                 sneaker.images?.find(i => i.isPrimary)?.imageUrl ||
//                 sneaker.images?.[0]?.imageUrl ||
//                 "/placeholder.svg"

//               return <AuctionCard key={a._id} auction={{ ...a, primaryImage }} />
//             })}
//           </div>
//         </section>
//       )}

//       {/* Sneakers Carousel */}
//       {sneakers.length > 0 && (
//         <section>
//           <h2 className="text-xl font-semibold mb-4">Available Sneakers</h2>
//           <div className="relative flex items-center gap-4">
//             {/* Prev button */}
//             <button
//               onClick={prevSlide}
//               className="absolute left-0 z-10 bg-primary/30 hover:bg-primary/50 text-white p-2 rounded-full"
//             >
//               ‹
//             </button>

//             {/* Carousel */}
//             <div className="overflow-hidden w-full">
//               <div
//                 className="flex transition-transform duration-500"
//                 style={{
//                   transform: `translateX(-${(currentIndex / sneakers.length) * 100}%)`,
//                   width: `${(sneakers.length / cardsPerView) * 100}%`,
//                 }}
//               >
//                 {sneakers.map((s) => (
//                   <div
//                     key={s._id}
//                     className="flex-shrink-0"
//                     style={{ width: `${100 / cardsPerView}%` }}
//                   >
//                     <SneakerCard sneaker={s} />
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Next button */}
//             <button
//               onClick={nextSlide}
//               className="absolute right-0 z-10 bg-primary/30 hover:bg-primary/50 text-white p-2 rounded-full"
//             >
//               ›
//             </button>
//           </div>
//         </section>
//       )}
//     </main>
//   )
// }

"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../services/api";
import React from "react";
import AuctionCard from "../components/AuctionCard";
import SneakerCard from "../components/SneakerCard";

export default function Home() {
  const [auctions, setAuctions] = useState([]);
  const [sneakers, setSneakers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);

  // Responsive cards per view
  useEffect(() => {
    const updateCardsPerView = () => {
      const width = window.innerWidth;
      if (width >= 1280) setCardsPerView(4);
      else if (width >= 1024) setCardsPerView(3);
      else if (width >= 768) setCardsPerView(2);
      else setCardsPerView(1);
    };
    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  // Fetch live auctions
  useEffect(() => {
    api
      .get("/auctions")
      .then(({ data }) => {
        const fixed = data.map((a) => {
          const sneaker = a.sneaker;
          if (!sneaker) return null;

          const images = (sneaker.images || []).map((img) => {
            let url = img.imageUrl;
            if (!url.startsWith("/uploads/") && !url.startsWith("http")) {
              url = `/uploads/${url}`;
            }
            return { ...img, imageUrl: url };
          });

          const primaryImage =
            images.find((i) => i.isPrimary)?.imageUrl ||
            images[0]?.imageUrl ||
            "/placeholder.svg";

          return { ...a, sneaker: { ...sneaker, images, primaryImage } };
        });

        setAuctions(fixed.filter(Boolean));
      })
      .catch((err) => console.error(err));
  }, []);

  // Fetch approved sneakers
  useEffect(() => {
    api
      .get("/sneakers")
      .then(({ data }) => {
        const fixed = data.map((s) => {
          const images = (s.images || []).map((img) => {
            let url = img.imageUrl;
            if (!url.startsWith("/uploads/") && !url.startsWith("http")) {
              url = `/uploads/${url}`;
            }
            return { ...img, imageUrl: url };
          });

          const primaryImage =
            images.find((i) => i.isPrimary)?.imageUrl ||
            images[0]?.imageUrl ||
            "/placeholder.svg";

          return { ...s, images, primaryImage };
        });
        setSneakers(fixed);
      })
      .catch((err) => console.error(err));
  }, []);

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + cardsPerView) % sneakers.length);
  const prevSlide = () =>
    setCurrentIndex((prev) => (prev - cardsPerView + sneakers.length) % sneakers.length);

  return (
    <main className="max-w-7xl mx-auto p-6 space-y-16 text-gray-800">
      {/* Header */}
      <section className="relative overflow-hidden rounded-3xl p-10 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 shadow-lg">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-3xl md:text-5xl font-extrabold tracking-tight"
        >
          Explore Iconic Sneakers & Live Auctions
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-gray-600 text-lg max-w-2xl"
        >
          Discover real-time bidding opportunities and a curated collection of verified sneakers from top sellers worldwide.
        </motion.p>
      </section>

      {/* Live Auctions */}
      {auctions.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold mb-6 border-b border-gray-300 pb-2">
            Live Auctions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {auctions.map((a) => (
              <AuctionCard
                key={a._id}
                auction={a}
                className="shadow-md hover:shadow-xl transition-shadow duration-300 rounded-2xl"
              />
            ))}
          </div>
        </section>
      )}

      {/* Sneakers Carousel */}
      {sneakers.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold mb-6 border-b border-gray-300 pb-2">
            Available Sneakers
          </h2>
          <div className="relative flex items-center gap-4">
            {/* Prev button */}
            <button
              onClick={prevSlide}
              className="absolute left-0 z-20 bg-gray-200/50 hover:bg-gray-300/70 text-gray-800 p-3 rounded-full shadow-md transition"
            >
              ‹
            </button>

            {/* Carousel */}
            <div className="overflow-hidden w-full rounded-2xl">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${(currentIndex / sneakers.length) * 100}%)`,
                  width: `${(sneakers.length / cardsPerView) * 100}%`,
                }}
              >
                {sneakers.map((s) => (
                  <div
                    key={s._id}
                    className="flex-shrink-0 p-2"
                    style={{ width: `${100 / cardsPerView}%` }}
                  >
                    <SneakerCard sneaker={s} className="rounded-xl shadow hover:shadow-xl transition-shadow duration-300" />
                  </div>
                ))}
              </div>
            </div>

            {/* Next button */}
            <button
              onClick={nextSlide}
              className="absolute right-0 z-20 bg-gray-200/50 hover:bg-gray-300/70 text-gray-800 p-3 rounded-full shadow-md transition"
            >
              ›
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
