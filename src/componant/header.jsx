function Header() {
  return (
    <header className="header">
      <div className="container mx-auto px-4">
        <nav className="navbar">
          <div className="logo">
            <a href="#home">CodeCraft</a>
          </div>
          <div className="nav-links">
            <a href="#home" className="active">
              Home
            </a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="menu-toggle">
            <i className="bi bi-list"></i>
          </div>
        </nav>
      </div>
    </header>
  );
}
export default Header ;