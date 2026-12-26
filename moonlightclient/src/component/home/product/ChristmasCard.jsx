"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { getProductPrice } from "@/lib/productPricing";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export default function ChristmasCard({ product }) {
  return (
    <div className="w-full flex justify-center py-2">
      <motion.div
        className="pl-grid pl-christmas-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        {product?.map((p) => (
          <motion.div
            key={p?.slug || p?.name}
            variants={cardVariants}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Link
              href={`/home/machines/${p.slug}`}
              className="pl-christmas-card block text-inherit no-underline"
              aria-label={`Merry Christmas! View ${p?.name}`}
            >
              <div className="pl-christmas-decoration" aria-hidden="true">
                <span>❄</span>
                <span>✦</span>
                <span>❄</span>
              </div>

              <div className="pl-christmas-content">
                <div className="pl-christmas-heading">
                  <Image
                    src="/logo.png"
                    alt="Moonlight Machinery"
                    width={500}
                    height={500}
                  />
                  <span>Season&apos;s Greetings</span>
                </div>

                <div className="pl-christmas-wish">
                  <span>Merry</span>
                  <strong>Christmas</strong>
                  <span>Wishing you joy and bright new beginnings</span>
                </div>

                <div className="pl-christmas-product">
                  {p?.images?.[0] && (
                    <Image
                      src={p.images[0]}
                      alt={p?.name || "Product"}
                      width={500}
                      height={500}
                      className="object-contain"
                    />
                  )}
                </div>

                <div className="pl-christmas-info">
                  <h2>{p?.name}</h2>
                  <p>₹{getProductPrice(p?.pricing).toLocaleString("en-IN")}</p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
