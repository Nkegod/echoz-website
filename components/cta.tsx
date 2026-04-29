import Link from "next/link";

export default function CTA() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <div className="relative overflow-hidden rounded-2xl bg-[#c9952a] p-8 text-center shadow-[0_25px_80px_rgba(201,149,42,0.22)]">
        <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
        <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-black/20 blur-2xl" />

        <div className="relative">
          <h2 className="text-2xl font-bold text-white">
            Let’s Work Together
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm text-white/90">
            We are ready to support your business with quality products and smart solutions.
          </p>

          <Link
            href="/contact"
            className="mt-5 inline-block rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}