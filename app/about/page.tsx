import Link from "next/link";

const values = [
  "Integrity & Professionalism",
  "Customer Satisfaction",
  "Quality Delivery",
  "Innovation & Growth",
  "Accountability",
  "Long-term Partnerships",
];

const highlights = [
  {
    title: "Multi",
    sub: "Sector Operations",
    text: "Operations spanning diverse industries with a flexible business structure.",
  },
  {
    title: "100%",
    sub: "Customer Focus",
    text: "A strong commitment to understanding customer needs and delivering value.",
  },
  {
    title: "Proven",
    sub: "Reliable Solutions",
    text: "Dependable products and services designed for long-term business growth.",
  },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function AboutPage() {
  return (
    <>
      <div style={{ background: "#03010f", color: "#fff", minHeight: "100vh" }}>
        {/* NAVBAR */}
        <nav
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            height: "72px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 3rem",
            background: "rgba(3,1,15,0.9)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            zIndex: 100,
          }}
        >
          {/* LOGO + NAME */}
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
            }}
          >
            <img
              src="/ECHOZ-logo.png"
              alt="ECHOZ Logo"
              style={{ width: "110px", height: "auto" }}
            />

            <span
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.25em",
                color: "#c9952a",
              }}
            >
              MULTI VENTURES LTD
            </span>
          </Link>

          {/* LINKS */}
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontSize: "0.8rem",
                  letterSpacing: "0.1em",
                  color:
                    link.href === "/about"
                      ? "#c9952a"
                      : "rgba(255,255,255,0.6)",
                  textDecoration: "none",
                }}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/contact"
              style={{
                background: "#c9952a",
                color: "#03010f",
                padding: "8px 18px",
                borderRadius: "999px",
                fontSize: "0.75rem",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Get in Touch
            </Link>
          </div>
        </nav>

        {/* HERO */}
        <section style={{ padding: "160px 3rem 100px" }}>
          <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
            <h1
              style={{
                fontSize: "clamp(3rem, 6vw, 5rem)",
                fontWeight: 700,
                lineHeight: 1.1,
              }}
            >
              Built for growth,
              <br />
              reliability, and{" "}
              <span style={{ color: "#c9952a" }}>real impact.</span>
            </h1>

            <p
              style={{
                marginTop: "1.5rem",
                maxWidth: "500px",
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.8,
              }}
            >
              ECHOZ MULTI VENTURES LTD operates across multiple sectors,
              delivering practical solutions, quality products, and reliable
              services that meet real-world needs.
            </p>
          </div>
        </section>

        {/* STORY */}
        <section style={{ padding: "0 3rem 80px" }}>
          <div
            style={{
              maxWidth: "1100px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "4rem",
            }}
          >
            <div>
              <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
                Solving real problems with practical solutions
              </h2>

              <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}>
                ECHOZ MULTI VENTURES LTD was established to deliver value across
                industries with professionalism, quality, and long-term focus.
              </p>
            </div>

            <div
              style={{
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "2rem",
                background: "rgba(255,255,255,0.03)",
              }}
            >
              <p>✦ Multi-sector operations</p>
              <p>✦ Business-driven solutions</p>
              <p>✦ Customer-first mindset</p>
              <p>✦ Long-term value creation</p>
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-6 md:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/3 p-7 shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-[#c9952a]/50 hover:bg-white/5"
                >
                  <div className="mb-6 h-11 w-11 rounded-full border border-[#c9952a]/30 bg-[#c9952a]/10" />

                  <h3 className="mb-2 text-2xl font-bold text-[#c9952a]">
                    {item.title}
                  </h3>

                  <p className="mb-3 text-sm font-semibold text-white">
                    {item.sub}
                  </p>

                  <p className="leading-7 text-white/65">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section style={{ padding: "80px 3rem" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <h2 style={{ marginBottom: "2rem" }}>Our Values</h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: "1rem",
              }}
            >
              {values.map((item) => (
                <div
                  key={item}
                  style={{
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "1.5rem",
                    borderRadius: "15px",
                  }}
                >
                  ✦ {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "0 3rem 100px" }}>
          <div
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              border: "1px solid rgba(201,149,42,0.3)",
              padding: "3rem",
              borderRadius: "20px",
              textAlign: "center",
            }}
          >
            <h2>Ready to work with us?</h2>
            <p style={{ color: "rgba(255,255,255,0.6)", marginTop: "1rem" }}>
              Let’s build something valuable together.
            </p>

            <Link
              href="/contact"
              style={{
                display: "inline-block",
                marginTop: "1.5rem",
                background: "#c9952a",
                color: "#03010f",
                padding: "10px 20px",
                borderRadius: "999px",
                textDecoration: "none",
              }}
            >
              Contact Us
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
