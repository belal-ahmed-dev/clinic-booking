import { useState } from "react";
import BookingForm from "./components/BookingForm.jsx";
import { CLINIC, services, weekHours } from "./data.js";

const icons = {
  tooth: "M12 5.5c-1.8-1.6-4.2-2.2-6-1.1C4 5.6 3.4 8.6 4.2 11.7c.7 2.8 1.6 5.4 2.5 6.9.6 1 1.9 1.1 2.4.1l1.4-2.8c.5-1 1.6-1 2.1 0l1.4 2.8c.5 1 1.8.9 2.4-.1.9-1.5 1.8-4.1 2.5-6.9.8-3.1.2-6.1-1.8-7.3-1.8-1.1-4.2-.5-6 1.1z",
  sparkle: "M4 15c2-1.5 4-1.5 6 0s4 1.5 6 0 3-1.3 4-.5M4 9c2-1.5 4-1.5 6 0s4 1.5 6 0 3-1.3 4-.5",
  star: "M12 3l2.2 5.6 5.8.4-4.4 3.8 1.4 5.7L12 15.4 7 18.5l1.4-5.7L4 9l5.8-.4z",
  crown: "M5 8h14l-1.2 11H6.2zM8.5 8V6a3.5 3.5 0 017 0v2",
  braces: "M4 7h16M7 7v13M17 7v13M7 12h10M7 16h10",
  child: "M12 11a3.2 3.2 0 100-6.4 3.2 3.2 0 000 6.4zM5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"
};

function ServiceIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#services", label: "الخدمات" },
    { href: "#how", label: "طريقة الحجز" },
    { href: "#contact", label: "العيادة" }
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-sand-200 bg-sand-50/90 backdrop-blur">
      <div className="mx-auto flex min-h-[74px] max-w-6xl items-center gap-4 px-5">
        <a href="#top" className="me-auto flex items-center gap-3 no-underline">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-clinic-50 text-clinic-700">
            <ServiceIcon name="tooth" />
          </span>
          <span className="leading-tight">
            <strong className="block text-base font-extrabold text-clinic-900">{CLINIC.name}</strong>
            <small className="text-xs text-clinic-900/60">طب وتجميل الأسنان</small>
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="التنقل الرئيسي">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-b-2 border-transparent py-1.5 text-sm font-medium text-clinic-900 hover:border-clinic-500"
            >
              {link.label}
            </a>
          ))}
          <a href="#booking" className="btn-primary">
            احجز موعد
          </a>
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-xl border border-sand-200 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">القائمة</span>
          <span className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-clinic-900" />
            <span className="block h-0.5 w-5 bg-clinic-900" />
            <span className="block h-0.5 w-5 bg-clinic-900" />
          </span>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-sand-200 bg-white px-5 py-4 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-sand-200 py-3 text-sm font-medium text-clinic-900"
            >
              {link.label}
            </a>
          ))}
          <a href="#booking" onClick={() => setOpen(false)} className="btn-primary mt-4 w-full">
            احجز موعد
          </a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const slots = ["10:30 ص", "12:00 م", "1:30 م", "5:00 م", "7:30 م"];

  return (
    <section className="pt-12 md:pt-16">
      <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="mb-4 inline-block rounded-full bg-clinic-50 px-4 py-1.5 text-sm font-bold text-clinic-700">
            الفيوم، شارع الحرية
          </p>
          <h1 className="max-w-[18ch] text-4xl font-extrabold leading-tight text-clinic-900 md:text-5xl">
            ابتسامة مرتاحة تبدأ بموعد بسيط
          </h1>
          <p className="mt-4 max-w-[52ch] text-lg text-clinic-900/70">
            احجز في دقيقة من غير مكالمات ولا انتظار. اختار الخدمة واليوم، وفريق العيادة يبعتلك تأكيد الموعد
            على واتساب قبل الميعاد بيوم.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#booking" className="btn-primary">
              احجز موعدك الآن
            </a>
            <a href="#services" className="btn-ghost">
              شوف الخدمات
            </a>
          </div>
          <ul className="mt-8 space-y-2.5 text-clinic-900">
            {[
              CLINIC.hours,
              "تأكيد على واتساب قبل الموعد",
              "غرفة تعقيم مستقلة لكل حالة"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-clinic-50 text-xs font-bold text-clinic-700">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <aside className="flex flex-col rounded-2xl border border-sand-200 bg-white p-6 shadow-card">
          <h2 className="text-lg font-bold text-clinic-900">أقرب المواعيد</h2>
          <p className="mt-1 text-sm text-clinic-900/60">المواعيد المتاحة تتحدث كل يوم الساعة 8 صباحًا.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {slots.map((slot, index) => (
              <span
                key={slot}
                className={
                  index === 2
                    ? "rounded-lg border border-sand-200 px-3 py-1.5 text-sm text-clinic-900/40 line-through"
                    : "rounded-lg border border-sand-200 bg-sand-50 px-3 py-1.5 text-sm font-medium text-clinic-900"
                }
              >
                {slot}
              </span>
            ))}
          </div>
          <dl className="mt-5 space-y-4 border-t border-sand-200 pt-5">
            <div>
              <dt className="text-xs font-bold text-clinic-900/60">العنوان</dt>
              <dd className="mt-0.5 text-clinic-900">{CLINIC.address}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-clinic-900/60">للاستفسار</dt>
              <dd className="mt-0.5">
                <a href="tel:+201000000000" dir="ltr" className="text-clinic-700 underline-offset-4 hover:underline">
                  {CLINIC.phone}
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-24 pb-12 pt-10 md:pb-16 md:pt-14">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-8 max-w-xl">
          <h2 className="text-3xl font-extrabold text-clinic-900">الخدمات</h2>
          <p className="mt-2 text-clinic-900/70">علاج عام وتجميلي في مكان واحد، والأسعار بتتحدد بعد الكشف.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-2xl border border-sand-200 bg-white p-6">
              <span className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-clinic-50 text-clinic-700">
                <ServiceIcon name={service.icon} />
              </span>
              <h3 className="text-lg font-bold text-clinic-900">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-clinic-900/70">{service.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Steps() {
  const steps = [
    { title: "اختار الخدمة", body: "حدد نوع الكشف أو العلاج اللي محتاجه من القائمة." },
    { title: "حدد اليوم والفترة", body: "اختار يوم من الأيام المتاحة، وفترة صبح أو بعد الظهر أو مساء." },
    { title: "استلم التأكيد", body: "هنكلمك على واتساب نأكد الموعد والساعة بالظبط." }
  ];

  return (
    <section id="how" className="scroll-mt-24 border-y border-sand-200 bg-sand-100 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-8 max-w-xl">
          <h2 className="text-3xl font-extrabold text-clinic-900">طريقة الحجز</h2>
          <p className="mt-2 text-clinic-900/70">ثلاث خطوات، ومش محتاج تتصل.</p>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-sand-200 bg-white p-6">
              <span className="mb-3 grid h-9 w-9 place-items-center rounded-full bg-clinic-600 font-extrabold text-white">
                {index + 1}
              </span>
              <h3 className="text-lg font-bold text-clinic-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-clinic-900/70">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-sand-200 bg-sand-100 py-12 md:py-16">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <h2 className="text-3xl font-extrabold text-clinic-900">العيادة</h2>
          <p className="mt-2 max-w-[46ch] text-clinic-900/70">
            {CLINIC.address}. الدور الأول، فيه أسانسير.
          </p>
          <dl className="mt-6 space-y-4">
            <div>
              <dt className="text-xs font-bold text-clinic-900/60">مواعيد العمل</dt>
              <dd className="mt-0.5">
                السبت - الخميس: 10 ص - 9 م
                <br />
                الجمعة: مغلق
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-clinic-900/60">الهاتف وواتساب</dt>
              <dd className="mt-0.5 flex flex-wrap gap-4">
                <a href="tel:+201000000000" dir="ltr" className="text-clinic-700 underline-offset-4 hover:underline">
                  {CLINIC.phone}
                </a>
                <a
                  href={`https://wa.me/${CLINIC.whatsapp}`}
                  target="_blank"
                  rel="noopener"
                  className="text-clinic-700 underline-offset-4 hover:underline"
                >
                  ابعت رسالة واتساب
                </a>
              </dd>
            </div>
          </dl>
          <a
            className="btn-ghost mt-6"
            href="https://www.google.com/maps/search/?api=1&query=شارع+الحرية+الفيوم"
            target="_blank"
            rel="noopener"
          >
            افتح الموقع على الخريطة
          </a>
        </div>

        <div className="rounded-2xl border border-sand-200 bg-white p-6">
          <h3 className="text-lg font-bold text-clinic-900">ساعات الأسبوع</h3>
          <table className="mt-3 w-full text-sm">
            <caption className="sr-only">مواعيد العمل الأسبوعية</caption>
            <tbody>
              {weekHours.map((row) => (
                <tr key={row.day} className="border-b border-sand-200 last:border-0">
                  <th scope="row" className="py-2 text-start font-medium text-clinic-900">
                    {row.day}
                  </th>
                  <td
                    dir={row.closed ? "rtl" : "ltr"}
                    className={
                      row.closed
                        ? "py-2 text-end font-medium text-red-700"
                        : "py-2 text-end tabular-nums text-clinic-900/80"
                    }
                  >
                    {row.hours}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div id="top" className="pb-20 md:pb-0">
      <a
        href="#booking"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-clinic-600 focus:px-4 focus:py-2 focus:text-white"
      >
        انتقل إلى نموذج الحجز
      </a>
      <Header />
      <main>
        <Hero />
        <Services />
        <Steps />
        <BookingForm />
        <Contact />
      </main>
      <footer className="border-t border-sand-200 py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 text-sm text-clinic-900/60">
          <p>{CLINIC.name} لطب الأسنان، الفيوم</p>
          <p className="text-xs">نموذج تجريبي: الأسماء والأرقام والمواعيد للعرض فقط.</p>
          <p>© {new Date().getFullYear()}</p>
        </div>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-sand-200 bg-white/95 p-3 backdrop-blur md:hidden">
        <a href="#booking" className="btn-primary w-full">
          احجز موعد
        </a>
      </div>
    </div>
  );
}
