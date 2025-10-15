import Image from "next/image";
import BottomNav from "./components/BottomNav";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-800">
      <BottomNav />
    </div>
  );
}
