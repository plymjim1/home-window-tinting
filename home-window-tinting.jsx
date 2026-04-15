import { useState, useEffect, useRef, useCallback } from "react";
import { Sun, Shield, Eye, Zap, ChevronRight, Star, Menu, X, Phone, Mail, MapPin, ArrowRight, Check, Home, Sparkles, ThermometerSun, Lock } from "lucide-react";

/* ──────────────────────────────────────────────
   INTERSECTION OBSERVER HOOK
   ────────────────────────────────────────────── */
function useInView(options = {}) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsInView(true); if (options.once !== false) obs.unobserve(el); } },
      { threshold: options.threshold || 0.15, rootMargin: options.rootMargin || "0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, isInView];
}

/* ──────────────────────────────────────────────
   ANIMATED COUNTER
   ────────────────────────────────────────────── */
function AnimatedCounter({ end, suffix = "", duration = 2000, isActive }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isActive) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [isActive, end, duration]);
  return <span>{count.toLocaleString()}{suffix}</span>;
}

/* ──────────────────────────────────────────────
   STAGGER WRAPPER
   ────────────────────────────────────────────── */
function FadeUp({ children, delay = 0, className = "" }) {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function SlideIn({ children, direction = "left", delay = 0, className = "" }) {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const x = direction === "left" ? "-60px" : "60px";
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translate(0,0)" : `translate(${x}, 0)`,
        transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ──────────────────────────────────────────────
   MAIN COMPONENT
   ────────────────────────────────────────────── */
export default function WindowTintingSite() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [trustRef, trustInView] = useInView({ threshold: 0.3 });
  const heroRef = useRef(null);
  const [heroOffset, setHeroOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      setHeroOffset(window.scrollY * 0.3);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["Home", "Services", "Areas We Serve", "About", "Contact"];

  const benefits = [
    { icon: ThermometerSun, title: "Energy Savings", desc: "Reduce cooling costs by up to 30%. Our premium films reject solar heat, keeping your home comfortable year-round without overworking your HVAC system.", color: "#0891B2" },
    { icon: Shield, title: "UV Protection", desc: "Block up to 99% of harmful UV rays that cause fading to your furniture, hardwood floors, and artwork. Protect what matters most inside your home.", color: "#F59E0B" },
    { icon: Lock, title: "Privacy & Security", desc: "Enjoy natural light without sacrificing privacy. Our films give you a clear view out while keeping prying eyes from seeing in during the day.", color: "#0891B2" },
    { icon: Eye, title: "Glare Reduction", desc: "Eliminate harsh glare on screens and reflective surfaces. Work from home, watch TV, or relax without constantly adjusting blinds.", color: "#F59E0B" },
  ];

  const steps = [
    { num: "01", title: "Get a Free Quote", desc: "Tell us about your home and windows. We'll provide a detailed, no-obligation estimate tailored to your needs within 24 hours." },
    { num: "02", title: "We Come to You", desc: "Our certified technicians arrive at your scheduled time with everything needed. Professional installation typically takes just a few hours." },
    { num: "03", title: "Enjoy Your Home", desc: "Immediately feel the difference — cooler rooms, less glare, and total UV protection. Backed by our lifetime warranty for peace of mind." },
  ];

  const testimonials = [
    { quote: "We noticed the difference the same day. Our living room used to be unbearable in the afternoon — now it's the most comfortable room in the house. Wish we'd done this years ago.", name: "Sarah & David Mitchell", location: "Austin, TX", stars: 5 },
    { quote: "The team was incredibly professional. They were on time, clean, and finished faster than expected. Our energy bill dropped noticeably the very first month after installation.", name: "James Thornton", location: "Phoenix, AZ", stars: 5 },
    { quote: "I work from home and the glare on my monitors was awful. Now I have perfect light all day long. The privacy tint is a bonus — no more neighbors peeking in during evening walks.", name: "Maria Gonzalez", location: "San Diego, CA", stars: 5 },
  ];

  const galleryItems = [
    { label: "Modern Living Room", type: "before" },
    { label: "Kitchen Bay Window", type: "after" },
    { label: "Master Bedroom Suite", type: "before" },
    { label: "Home Office Space", type: "after" },
    { label: "Sunroom Transformation", type: "before" },
    { label: "Floor-to-Ceiling Windows", type: "after" },
  ];

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif", color: "#1A1A1A", background: "#FFFFFF", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        
        .nav-glass { backdrop-filter: blur(20px) saturate(180%); -webkit-backdrop-filter: blur(20px) saturate(180%); }
        
        .btn-primary {
          background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
          color: white; font-weight: 700; border: none; cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16,1,0.3,1);
          box-shadow: 0 4px 14px rgba(245,158,11,0.35);
        }
        .btn-primary:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 8px 25px rgba(245,158,11,0.45); }
        
        .btn-secondary {
          background: transparent; color: white; font-weight: 700;
          border: 2.5px solid rgba(255,255,255,0.8); cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16,1,0.3,1);
        }
        .btn-secondary:hover { background: rgba(255,255,255,0.15); transform: translateY(-2px); border-color: white; }
        
        .btn-dark {
          background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
          color: white; font-weight: 700; border: none; cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16,1,0.3,1);
          box-shadow: 0 4px 14px rgba(245,158,11,0.35);
        }
        .btn-dark:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 8px 25px rgba(245,158,11,0.45); }

        .card-hover { transition: all 0.4s cubic-bezier(0.16,1,0.3,1); }
        .card-hover:hover { transform: translateY(-8px); box-shadow: 0 25px 60px rgba(0,0,0,0.1); }
        
        .gallery-item { overflow: hidden; }
        .gallery-item img, .gallery-item .placeholder {
          transition: transform 0.6s cubic-bezier(0.16,1,0.3,1);
        }
        .gallery-item:hover img, .gallery-item:hover .placeholder { transform: scale(1.05); }

        .hero-gradient {
          background: linear-gradient(135deg, #0C1825 0%, #0E2A3F 30%, #0A3A5C 60%, #0D2137 100%);
        }

        .step-line {
          background: linear-gradient(90deg, #0891B2 0%, #F59E0B 100%);
        }
        
        .trust-item { transition: transform 0.3s ease; }
        .trust-item:hover { transform: translateY(-3px); }

        .testimonial-card {
          background: linear-gradient(145deg, #FFFFFF 0%, #F8FFFE 100%);
        }

        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        .float-anim { animation: float 6s ease-in-out infinite; }

        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        .shimmer { background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%); background-size: 200% 100%; animation: shimmer 3s infinite; }

        .mobile-menu {
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), opacity 0.4s ease;
        }

        @media (max-width: 768px) {
          .hero-heading { font-size: clamp(2.2rem, 8vw, 3.5rem) !important; }
          .section-heading { font-size: clamp(1.8rem, 6vw, 2.8rem) !important; }
          .section-pad { padding-top: 70px !important; padding-bottom: 70px !important; }
        }
      `}</style>

      {/* ═══════ NAVIGATION ═══════ */}
      <nav
        className="nav-glass"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
          background: scrolled ? "rgba(255,255,255,0.92)" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "1px solid transparent",
          transition: "all 0.4s ease",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 80 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 12,
              background: "linear-gradient(135deg, #0891B2 0%, #06B6D4 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Sun size={22} color="white" strokeWidth={2.5} />
            </div>
            <span style={{
              fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em",
              color: scrolled ? "#1A1A1A" : "white",
              transition: "color 0.4s ease",
            }}>
              ClearView
            </span>
          </div>

          {/* Desktop nav */}
          <div style={{ display: "flex", alignItems: "center", gap: 36 }} className="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontSize: 15, fontWeight: 600, textDecoration: "none",
                  color: scrolled ? "#1A1A1A" : "rgba(255,255,255,0.9)",
                  transition: "color 0.3s ease",
                  letterSpacing: "0.01em",
                }}
              >
                {link}
              </a>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <button
              className="btn-primary"
              style={{
                padding: "14px 28px", borderRadius: 50, fontSize: 15,
                display: "flex", alignItems: "center", gap: 8,
              }}
            >
              <Phone size={16} /> Get a Free Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                display: "none", background: "none", border: "none", cursor: "pointer",
                color: scrolled ? "#1A1A1A" : "white",
              }}
              className="mobile-toggle"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div
            className="mobile-menu"
            style={{
              position: "absolute", top: 80, left: 0, right: 0,
              background: "rgba(255,255,255,0.98)", padding: "24px",
              borderBottom: "1px solid rgba(0,0,0,0.08)",
              display: "flex", flexDirection: "column", gap: 20,
            }}
          >
            {navLinks.map((link) => (
              <a key={link} href="#" style={{ fontSize: 18, fontWeight: 600, color: "#1A1A1A", textDecoration: "none" }}>{link}</a>
            ))}
          </div>
        )}

        <style>{`
          @media (max-width: 900px) {
            .desktop-nav { display: none !important; }
            .mobile-toggle { display: block !important; }
          }
          @media (min-width: 901px) { .mobile-toggle { display: none !important; } }
        `}</style>
      </nav>

      {/* ═══════ HERO ═══════ */}
      <section
        ref={heroRef}
        className="hero-gradient"
        style={{
          minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative", overflow: "hidden",
          padding: "120px 24px 80px",
        }}
      >
        {/* Animated background elements */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div className="float-anim" style={{
            position: "absolute", top: "10%", right: "5%", width: 500, height: 500,
            borderRadius: "50%", background: "radial-gradient(circle, rgba(8,145,178,0.12) 0%, transparent 70%)",
            transform: `translateY(${heroOffset * 0.3}px)`,
          }} />
          <div className="float-anim" style={{
            position: "absolute", bottom: "15%", left: "0%", width: 400, height: 400,
            borderRadius: "50%", background: "radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)",
            animationDelay: "3s", transform: `translateY(${heroOffset * 0.2}px)`,
          }} />
          {/* Subtle grid overlay */}
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }} />
          {/* Window pane decorative element */}
          <div style={{
            position: "absolute", right: "-5%", top: "50%", transform: `translateY(calc(-50% + ${heroOffset * 0.15}px))`,
            width: 450, height: 550, border: "2px solid rgba(255,255,255,0.07)",
            borderRadius: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2,
          }}>
            {[0,1,2,3].map(i => (
              <div key={i} style={{ border: "1px solid rgba(255,255,255,0.04)", borderRadius: 8, background: `rgba(8,145,178,${0.02 + i * 0.01})` }} />
            ))}
          </div>
        </div>

        <div style={{ maxWidth: 900, textAlign: "center", position: "relative", zIndex: 2 }}>
          <FadeUp delay={0.1}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(255,255,255,0.1)", borderRadius: 50,
              padding: "10px 20px", marginBottom: 32, border: "1px solid rgba(255,255,255,0.15)",
            }}>
              <Sparkles size={16} color="#F59E0B" />
              <span style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.9)", letterSpacing: "0.03em" }}>
                AMERICA'S TRUSTED HOME WINDOW TINTING EXPERTS
              </span>
            </div>
          </FadeUp>

          <FadeUp delay={0.25}>
            <h1
              className="hero-heading"
              style={{
                fontSize: "clamp(2.8rem, 5.5vw, 4.8rem)", fontWeight: 800,
                color: "white", lineHeight: 1.08, letterSpacing: "-0.03em",
                marginBottom: 28,
              }}
            >
              Transform Your Home
              <br />
              <span style={{ background: "linear-gradient(135deg, #06B6D4 0%, #22D3EE 50%, #F59E0B 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                with Professional
              </span>
              <br />
              Window Tinting
            </h1>
          </FadeUp>

          <FadeUp delay={0.45}>
            <p style={{
              fontSize: "clamp(1.1rem, 2vw, 1.35rem)", color: "rgba(255,255,255,0.7)",
              lineHeight: 1.7, maxWidth: 620, margin: "0 auto 44px", fontWeight: 400,
            }}>
              Reduce energy costs, block 99% of UV rays, and enhance your home's comfort and privacy — all with a single upgrade. Serving homeowners nationwide.
            </p>
          </FadeUp>

          <FadeUp delay={0.6}>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn-primary" style={{
                padding: "18px 36px", borderRadius: 50, fontSize: 17,
                display: "flex", alignItems: "center", gap: 10,
              }}>
                Get a Free Quote <ArrowRight size={18} />
              </button>
              <button className="btn-secondary" style={{
                padding: "18px 36px", borderRadius: 50, fontSize: 17,
                display: "flex", alignItems: "center", gap: 10,
              }}>
                View Our Work <ChevronRight size={18} />
              </button>
            </div>
          </FadeUp>
        </div>

        {/* Bottom fade */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 120, background: "linear-gradient(transparent, #F8F8F8)" }} />
      </section>

      {/* ═══════ TRUST BAR ═══════ */}
      <section ref={trustRef} style={{ background: "#F8F8F8", padding: "0 24px" }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto",
          padding: "48px 0",
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32,
          textAlign: "center",
        }}>
          {[
            { value: 10000, suffix: "+", label: "Homes Tinted", icon: Home },
            { value: 50, suffix: "", label: "States Served", icon: MapPin },
            { value: 4.9, suffix: "", label: "Star Rating", icon: Star, isDecimal: true },
            { value: 100, suffix: "%", label: "Satisfaction Guaranteed", icon: Check },
          ].map((item, i) => (
            <div key={i} className="trust-item" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <item.icon size={28} color="#0891B2" strokeWidth={2} />
              <div style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 800, color: "#1A1A1A", letterSpacing: "-0.02em" }}>
                {item.isDecimal ? (
                  <span>{trustInView ? "4.9" : "0"}</span>
                ) : (
                  <AnimatedCounter end={item.value} suffix={item.suffix} isActive={trustInView} />
                )}
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#666", letterSpacing: "0.02em" }}>{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════ BENEFITS ═══════ */}
      <section className="section-pad" style={{ padding: "140px 24px", background: "#FFFFFF" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <FadeUp>
            <div style={{ textAlign: "center", marginBottom: 72 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#0891B2", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16, display: "block" }}>
                WHY CHOOSE US
              </span>
              <h2 className="section-heading" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, color: "#1A1A1A", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                The Benefits of Home
                <br />Window Tinting
              </h2>
            </div>
          </FadeUp>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28 }}>
            {benefits.map((b, i) => (
              <FadeUp key={i} delay={i * 0.12}>
                <div
                  className="card-hover"
                  style={{
                    background: "#FFFFFF", borderRadius: 24, padding: "40px 36px",
                    boxShadow: "0 4px 30px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)",
                    height: "100%",
                  }}
                >
                  <div style={{
                    width: 64, height: 64, borderRadius: 18,
                    background: `${b.color}12`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 24,
                  }}>
                    <b.icon size={28} color={b.color} strokeWidth={2} />
                  </div>
                  <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 14, color: "#1A1A1A", letterSpacing: "-0.01em" }}>{b.title}</h3>
                  <p style={{ fontSize: 16, lineHeight: 1.7, color: "#555", fontWeight: 400 }}>{b.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ HOW IT WORKS ═══════ */}
      <section className="section-pad" style={{ padding: "140px 24px", background: "#F8F8F8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <FadeUp>
            <div style={{ textAlign: "center", marginBottom: 80 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#F59E0B", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16, display: "block" }}>
                OUR PROCESS
              </span>
              <h2 className="section-heading" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, color: "#1A1A1A", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                How It Works —
                <br />
                Simple as 1, 2, 3
              </h2>
            </div>
          </FadeUp>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 36, position: "relative" }}>
            {steps.map((s, i) => (
              <FadeUp key={i} delay={i * 0.2}>
                <div style={{ textAlign: "center", position: "relative", padding: "0 12px" }}>
                  <div style={{
                    width: 88, height: 88, borderRadius: "50%",
                    background: "linear-gradient(135deg, #0891B2 0%, #06B6D4 100%)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 28px",
                    boxShadow: "0 8px 30px rgba(8,145,178,0.3)",
                  }}>
                    <span style={{ fontSize: 28, fontWeight: 800, color: "white" }}>{s.num}</span>
                  </div>
                  <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 14, color: "#1A1A1A" }}>{s.title}</h3>
                  <p style={{ fontSize: 16, lineHeight: 1.7, color: "#555", maxWidth: 320, margin: "0 auto" }}>{s.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ GALLERY ═══════ */}
      <section className="section-pad" style={{ padding: "140px 24px", background: "#FFFFFF" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <FadeUp>
            <div style={{ textAlign: "center", marginBottom: 72 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#0891B2", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16, display: "block" }}>
                OUR WORK
              </span>
              <h2 className="section-heading" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, color: "#1A1A1A", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                See the Difference
              </h2>
            </div>
          </FadeUp>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {galleryItems.map((item, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div
                  className="gallery-item"
                  style={{
                    borderRadius: 20, overflow: "hidden",
                    position: "relative", cursor: "pointer",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                  }}
                >
                  <div
                    className="placeholder"
                    style={{
                      height: 280,
                      background: item.type === "before"
                        ? "linear-gradient(145deg, #E8E0D4 0%, #D4C8B8 100%)"
                        : "linear-gradient(145deg, #C8E6EC 0%, #A8D4DE 100%)",
                      display: "flex", flexDirection: "column",
                      alignItems: "center", justifyContent: "center", gap: 12,
                    }}
                  >
                    <div style={{
                      background: "rgba(255,255,255,0.5)", borderRadius: 12,
                      padding: "8px 16px", fontSize: 12, fontWeight: 700,
                      letterSpacing: "0.08em", textTransform: "uppercase",
                      color: "#1A1A1A",
                    }}>
                      {item.type === "before" ? "Before" : "After"}
                    </div>
                    <span style={{ fontSize: 18, fontWeight: 600, color: "#1A1A1A" }}>{item.label}</span>
                    <span style={{ fontSize: 13, color: "#666" }}>[Project Photo]</span>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section className="section-pad" style={{ padding: "140px 24px", background: "#F8F8F8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <FadeUp>
            <div style={{ textAlign: "center", marginBottom: 72 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#F59E0B", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16, display: "block" }}>
                TESTIMONIALS
              </span>
              <h2 className="section-heading" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, color: "#1A1A1A", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                What Homeowners
                <br />Are Saying
              </h2>
            </div>
          </FadeUp>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
            {testimonials.map((t, i) => (
              <SlideIn key={i} direction={i % 2 === 0 ? "left" : "right"} delay={i * 0.15}>
                <div
                  className="testimonial-card card-hover"
                  style={{
                    borderRadius: 24, padding: "40px 36px",
                    boxShadow: "0 4px 25px rgba(0,0,0,0.05)",
                    border: "1px solid rgba(8,145,178,0.08)",
                    height: "100%", display: "flex", flexDirection: "column",
                  }}
                >
                  <div style={{ display: "flex", gap: 3, marginBottom: 20 }}>
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <Star key={j} size={20} fill="#F59E0B" color="#F59E0B" />
                    ))}
                  </div>
                  <p style={{
                    fontSize: 17, lineHeight: 1.75, color: "#333",
                    fontStyle: "italic", flex: 1, marginBottom: 28,
                    fontWeight: 400,
                  }}>
                    "{t.quote}"
                  </p>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#1A1A1A" }}>{t.name}</div>
                    <div style={{ fontSize: 14, color: "#888", marginTop: 4, display: "flex", alignItems: "center", gap: 6 }}>
                      <MapPin size={14} /> {t.location}
                    </div>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CTA BANNER ═══════ */}
      <section style={{ padding: "0 24px" }}>
        <FadeUp>
          <div style={{
            maxWidth: 1280, margin: "0 auto",
            background: "linear-gradient(135deg, #0C1825 0%, #0E3A52 50%, #0A2F44 100%)",
            borderRadius: 32, padding: "80px 48px",
            textAlign: "center", position: "relative", overflow: "hidden",
          }}>
            {/* Decorative circles */}
            <div style={{ position: "absolute", top: -60, right: -60, width: 250, height: 250, borderRadius: "50%", background: "rgba(8,145,178,0.1)" }} />
            <div style={{ position: "absolute", bottom: -40, left: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(245,158,11,0.08)" }} />

            <div style={{ position: "relative", zIndex: 2 }}>
              <h2 style={{
                fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800,
                color: "white", letterSpacing: "-0.03em", lineHeight: 1.15,
                marginBottom: 20,
              }}>
                Ready to Transform
                <br />Your Home?
              </h2>
              <p style={{
                fontSize: 18, color: "rgba(255,255,255,0.65)",
                maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.7,
              }}>
                Join thousands of homeowners across America who've upgraded their comfort, privacy, and energy savings with ClearView window tinting.
              </p>
              <button className="btn-primary" style={{
                padding: "20px 44px", borderRadius: 50, fontSize: 18,
                display: "inline-flex", alignItems: "center", gap: 10,
              }}>
                Get Your Free Quote Today <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer style={{ background: "#1A1A1A", color: "white", marginTop: 120 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 24px 40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48, marginBottom: 60 }}>
            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12,
                  background: "linear-gradient(135deg, #0891B2 0%, #06B6D4 100%)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Sun size={20} color="white" strokeWidth={2.5} />
                </div>
                <span style={{ fontSize: 20, fontWeight: 800 }}>ClearView</span>
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.5)", maxWidth: 260 }}>
                America's leading home window tinting service. Professional installations backed by a lifetime warranty.
              </p>
            </div>

            {/* Company */}
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>Company</h4>
              {["About Us", "Careers", "Contact", "Blog"].map(l => (
                <a key={l} href="#" style={{ display: "block", fontSize: 15, color: "rgba(255,255,255,0.65)", textDecoration: "none", marginBottom: 14, transition: "color 0.2s" }}>
                  {l}
                </a>
              ))}
            </div>

            {/* Services */}
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>Services</h4>
              {["Residential Tinting", "Solar Film", "Security Film", "Decorative Film", "Commercial Tinting"].map(l => (
                <a key={l} href="#" style={{ display: "block", fontSize: 15, color: "rgba(255,255,255,0.65)", textDecoration: "none", marginBottom: 14 }}>
                  {l}
                </a>
              ))}
            </div>

            {/* Top Markets */}
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>Top Markets</h4>
              {["Los Angeles, CA", "Phoenix, AZ", "Houston, TX", "Miami, FL", "Atlanta, GA", "Dallas, TX"].map(l => (
                <a key={l} href="#" style={{ display: "block", fontSize: 15, color: "rgba(255,255,255,0.65)", textDecoration: "none", marginBottom: 14 }}>
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: 28,
            display: "flex", justifyContent: "space-between", alignItems: "center",
            flexWrap: "wrap", gap: 16,
          }}>
            <span style={{ fontSize: 14, color: "rgba(255,255,255,0.35)" }}>
              © 2026 ClearView Window Tinting. All rights reserved.
            </span>
            <div style={{ display: "flex", gap: 24 }}>
              {["Privacy Policy", "Terms of Service", "Sitemap"].map(l => (
                <a key={l} href="#" style={{ fontSize: 14, color: "rgba(255,255,255,0.35)", textDecoration: "none" }}>
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
