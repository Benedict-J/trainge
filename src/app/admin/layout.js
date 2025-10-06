import Navbar from "@/components/Navbar";

export default function AdminLayout({ children }) {
  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      {children}
    </div>
  );
}
