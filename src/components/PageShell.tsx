import React from "react";

/**
 * Satu wrapper lebar untuk SEMUA halaman (Skills, Experience, Projects,
 * About, Education, Contact), supaya lebar dan posisi kontennya konsisten.
 * RATA KIRI (bukan mx-auto): konten menempel dekat kompas sebagai jangkar,
 * sisa ruang ada di kanan dalam jumlah kecil.
 */
export const PageShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="w-full px-5 sm:px-10 lg:px-16 xl:px-24">
    <div className="w-full max-w-[1360px]">{children}</div>
  </div>
);
