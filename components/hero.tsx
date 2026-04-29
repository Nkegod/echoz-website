import Link from "next/link";

const heroCards = [
  {
    title: "Business Support",
    text: "Practical solutions that help businesses operate better and grow.",
  },
  {
    title: "Quality Products",
    text: "Supplying useful products for everyday needs and business use.",
  },
  {
    title: "Digital Innovation",
    text: "Smart tools and digital systems that improve operations.",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#c9952a]/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-5 inline-block rounded-full border border-[#c9952a]/40 bg-[#c9952a]/10 px-4 py-2 text-sm text-[#c9952a]">
            REGISTERED BUSINESS • MULTI-SECTOR SOLUTIONS
          </p>

          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Smart Solutions for Business,
            <span className="block text-[#c9952a]">
              Products, and Innovation.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            ECHOZ Multi Ventures Ltd delivers reliable products, practical
            business support, and smart digital solutions for individuals,
            organizations, and growing enterprises.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/services"
              className="rounded-full bg-[#c9952a] px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-[0_15px_40px_rgba(201,149,42,0.25)]"
            >
              Explore Services
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-white/20 px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-slate-950"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="h-20" />

        <div className="grid gap-6 md:grid-cols-3">
          {heroCards.map((card) => (
            <div
              key={card.title}
              className="group rounded-2xl border border-white/10 bg-white/4 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9952a]/50 hover:bg-white/[0.07] hover:shadow-[0_20px_60px_rgba(201,149,42,0.12)]"
            >
              <div className="mb-4 h-10 w-10 rounded-full bg-[#c9952a]/15 ring-1 ring-[#c9952a]/30 transition group-hover:bg-[#c9952a]/25" />

              <h3 className="font-bold text-[#c9952a]">{card.title}</h3>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}