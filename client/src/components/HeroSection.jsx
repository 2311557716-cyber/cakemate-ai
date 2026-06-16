import { ArrowRight, Sparkles } from "lucide-react";

function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <h1>
          Bánh ngon trao tay <br />
          Yêu thương đong đầy
        </h1>

        <p>
          Đặt bánh ngọt trực tuyến dễ dàng, nhanh chóng và nhận gợi ý sản phẩm
          phù hợp từ trợ lý AI của CakeMate.
        </p>

        <div className="hero-actions">
          <button className="primary-btn">
            Khám phá ngay
            <ArrowRight size={18} />
          </button>

          <button className="outline-btn">
            <Sparkles size={18} />
            AI gợi ý cho tôi
          </button>
        </div>

        <div className="slider-dots">
          <span className="active"></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <img
        className="hero-image"
        src="/images/hero-strawberry-cake.jpg"
        alt="Bánh kem dâu tây"
      />
    </section>
  );
}

export default HeroSection;