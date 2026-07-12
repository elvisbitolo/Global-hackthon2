export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-600 to-green-800 px-4 py-12">
      {children}
    </div>
  );
}
