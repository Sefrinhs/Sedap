import { Link } from "react-router-dom";

export default function NotFound({
  code = "404",
  message = "Halaman yang Anda cari tidak ditemukan."
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <span className="rounded-full bg-hijau-muda/40 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-hijau-tua mb-4">
        Error {code}
      </span>
      <h1 className="text-6xl sm:text-7xl font-extrabold text-hijau-tua">
        {code}
      </h1>
      <p className="text-hijau-tua/60 mt-3 max-w-md text-sm sm:text-base">
        {message}
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center rounded-xl bg-hijau px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-hijau-tua transition"
      >
        Kembali ke Dashboard
      </Link>
    </div>
  );
}
