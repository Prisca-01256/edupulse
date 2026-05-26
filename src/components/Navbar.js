import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Modules', path: '/modules' },
    { name: 'Lectures', path: '/lectures' },
    { name: 'Coursework', path: '/coursework' },
    { name: 'Examinations', path: '/examinations' },
    { name: 'Financialstatus', path: '/financialstatus' },
  ];

  return (
    <nav className="bg-blue-700 px-8 py-4">
      
      {/* TOP ROW - Logo and Student Name */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-white text-2xl font-bold tracking-wide">
          Edu<span className="text-orange-400">Pulse</span>
        </h1>
        <div className="flex items-center gap-3">
          <div className="bg-orange-400 rounded-full w-10 h-10 flex items-center justify-center">
            <span className="text-white font-bold">P</span>
          </div>
          <span className="text-white font-medium">Prisca</span>
        </div>
      </div>

      {/* BOTTOM ROW - Navigation Links */}
      <div className="flex gap-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200
              ${location.pathname === item.path
                ? 'bg-orange-400 text-white'
                : 'text-blue-100 hover:bg-blue-600 hover:text-white'
              }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

    </nav>
  );
}

export default Navbar;