import { Link } from "react-router-dom"

function Header() {
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-primary-700">Society Management</span>
        </div>
        <nav className="space-x-4">
          <Link to="/" className="text-gray-700 hover:text-primary-600 font-medium">Home</Link>
          <Link to="/login" className="text-gray-700 hover:text-primary-600 font-medium">Sign In</Link>
          <Link to="/register" className="text-gray-700 hover:text-primary-600 font-medium">Sign Up</Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-gray-100 py-6 mt-16">
      <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Society Management. All rights reserved.
      </div>
    </footer>
  )
}

export default function Homepage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-primary-50 to-white py-16 px-4">
        <div className="max-w-2xl w-full text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">Welcome to Society Management</h1>
          <p className="text-lg text-gray-600 mb-8">Effortlessly manage your society's residents, maintenance, complaints, visitors, and more. Secure, simple, and powerful.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="btn-primary text-center">Sign In</Link>
            <Link to="/register" className="btn-secondary text-center">Sign Up</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
