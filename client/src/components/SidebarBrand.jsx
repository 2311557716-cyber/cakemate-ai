import { Sparkles, Leaf, Truck, ShieldCheck } from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    text: "Gợi ý thông minh với AI",
  },
  {
    icon: Leaf,
    text: "Nguyên liệu cao cấp",
  },
  {
    icon: Truck,
    text: "Giao hàng nhanh chóng",
  },
  {
    icon: ShieldCheck,
    text: "Thanh toán an toàn",
  },
];

function SidebarBrand() {
  return (
    <aside className="sidebar-brand">
      <div className="brand-top">
        <img
          src="/images/logo-sweetcake.png"
          alt="CakeMate AI Logo"
          className="brand-logo"
        />

        <p>
          CakeMate AI mang đến trải nghiệm mua sắm bánh ngọt thông minh với gợi
          ý cá nhân hóa, đặt bánh dễ dàng và hương vị ngọt ngào cho mọi khoảnh
          khắc đáng nhớ.
        </p>
      </div>

      <div className="benefit-list">
        {benefits.map((item) => {
          const Icon = item.icon;

          return (
            <div className="benefit-item" key={item.text}>
              <div className="benefit-icon">
                <Icon size={21} />
              </div>
              <span>{item.text}</span>
            </div>
          );
        })}
      </div>

      <div className="sidebar-image">
        <img
          src="/images/product-matcha-cake.jpg"
          alt="Bánh matcha trang trí"
        />
      </div>
    </aside>
  );
}

export default SidebarBrand;