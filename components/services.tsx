export default function Services() {
  const items = [
    {
      title: "Business Solutions",
      desc: "Practical support to help organizations grow and operate efficiently.",
    },
    {
      title: "Products & Trading",
      desc: "Supplying quality products for everyday and business needs.",
    },
    {
      title: "Technology & Innovation",
      desc: "Smart tools and systems to improve business operations.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <h2 className="text-2xl font-bold md:text-3xl">What We Do</h2>

      <p className="mt-3 max-w-xl text-sm text-slate-400 md:text-base">
        We provide value across business, product supply, and digital solutions.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="group rounded-xl border border-white/10 bg-white/4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9952a]/50 hover:bg-white/[0.07] hover:shadow-[0_20px_60px_rgba(201,149,42,0.12)]"
          >
            <div className="mb-4 h-10 w-10 rounded-full bg-[#c9952a]/15 ring-1 ring-[#c9952a]/30 transition group-hover:bg-[#c9952a]/25" />

            <h3 className="font-semibold text-[#c9952a]">
              {item.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-300">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}