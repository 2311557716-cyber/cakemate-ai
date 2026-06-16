import { Search, User, ShoppingCart } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        <span>CakeMate</span>
        <small>AI-powered sweet bakery</small>
      </div>

      <nav className="nav-menu">
        <a className="active" href="#home">Trang chủ</a>
        <a href="#products">Sản phẩm</a>
        <a href="#occasion">Bánh theo dịp</a>
        <a href="#ai">AI gợi ý</a>
        <a href="#about">Về chúng tôi</a>
        <a href="#blog">Blog</a>
      </nav>

      <div className="header-actions">
        <button aria-label="Tìm kiếm">
          <Search size={21} />
        </button>

        <button aria-label="Tài khoản">
          <User size={21} />
        </button>

        <button className="cart-button" aria-label="Giỏ hàng">
          <ShoppingCart size={22} />
          <span>3</span>
        </button>
      </div>
    </header>
  );
}

export default Header;