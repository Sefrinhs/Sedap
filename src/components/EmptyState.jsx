import { BsDatabaseExclamation } from "react-icons/bs";

export default function EmptyState({ text = "Belum ada data" }) {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center text-hijau-tua/45">
      <BsDatabaseExclamation className="text-4xl mb-3 text-hijau-tua/30" />
      <p className="text-sm font-medium text-hijau-tua/60">{text}</p>
    </div>
  );
}
