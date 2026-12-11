import { useMemo, useState } from "react";
import { CLINIC, periods, serviceOptions } from "../data.js";

const emptyForm = { name: "", phone: "", service: "", date: "", period: "", notes: "" };

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value + "T12:00:00");
  return date.toLocaleDateString("ar-EG", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });
}

function isFriday(value) {
  return new Date(value + "T12:00:00").getDay() === 5;
}

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function normalisePhone(value) {
  const latin = value.replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)));
  let digits = latin.replace(/[^\d+]/g, "");

  if (digits.startsWith("+20")) digits = "0" + digits.slice(3);
  else if (digits.startsWith("0020")) digits = "0" + digits.slice(4);
  else if (digits.startsWith("20") && digits.length === 12) digits = "0" + digits.slice(2);

  return digits;
}

function validate(values) {
  const errors = {};

  if (values.name.trim().length < 3) {
    errors.name = "اكتب الاسم بالكامل، 3 حروف على الأقل.";
  }

  if (!/^01[0125][0-9]{8}$/.test(normalisePhone(values.phone))) {
    errors.phone = "رقم الموبايل لازم يبدأ بـ010 أو 011 أو 012 أو 015 ويكون 11 رقم.";
  }

  if (!values.service) errors.service = "اختار الخدمة المطلوبة.";

  if (!values.date) {
    errors.date = "اختار يوم مناسب.";
  } else if (isFriday(values.date)) {
    errors.date = "العيادة مقفولة يوم الجمعة، اختار يوم تاني.";
  }

  if (!values.period) errors.period = "اختار الفترة اللي تناسبك.";

  return errors;
}

export default function BookingForm() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [booking, setBooking] = useState(null);

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const whatsappHref = useMemo(() => {
    if (!booking) return "#";
    const lines = [
      "طلب حجز موعد",
      `الاسم: ${booking.name}`,
      `الموبايل: ${normalisePhone(booking.phone)}`,
      `الخدمة: ${booking.service}`,
      `اليوم: ${formatDate(booking.date)}`,
      `الفترة: ${booking.period}`
    ];
    if (booking.notes) lines.push(`ملاحظات: ${booking.notes}`);
    return `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [booking]);

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      const firstField = Object.keys(found)[0];
      document.getElementById(firstField)?.focus();
      return;
    }

    setStatus("saving");
    window.setTimeout(() => {
      setBooking({ ...values });
      setStatus("done");
    }, 500);
  }

  function reset() {
    setValues(emptyForm);
    setErrors({});
    setBooking(null);
    setStatus("idle");
    document.getElementById("name")?.focus();
  }

  return (
    <section id="booking" className="scroll-mt-24 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-8 max-w-xl">
          <h2 className="text-3xl font-extrabold text-clinic-900">احجز موعدك</h2>
          <p className="mt-2 text-clinic-900/70">املأ البيانات، وهنرجعلك بتأكيد الموعد في نفس اليوم.</p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-sand-200 bg-white p-6 shadow-card md:p-8"
          >
            <div className="mb-4">
              <label htmlFor="name" className="field-label">
                الاسم بالكامل
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="مثال: أحمد محمود"
                className={`field-input ${errors.name ? "border-red-600 bg-red-50/40" : ""}`}
                value={values.name}
                onChange={(event) => update("name", event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p id="name-error" className="field-error">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label htmlFor="phone" className="field-label">
                رقم الموبايل
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                dir="ltr"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="01xxxxxxxxx"
                className={`field-input ${errors.phone ? "border-red-600 bg-red-50/40" : ""}`}
                value={values.phone}
                onChange={(event) => update("phone", event.target.value.slice(0, 20))}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
              />
              {errors.phone && (
                <p id="phone-error" className="field-error">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label htmlFor="service" className="field-label">
                الخدمة المطلوبة
              </label>
              <select
                id="service"
                name="service"
                className={`field-input ${errors.service ? "border-red-600 bg-red-50/40" : ""}`}
                value={values.service}
                onChange={(event) => update("service", event.target.value)}
                aria-invalid={Boolean(errors.service)}
              >
                <option value="">اختار الخدمة</option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.service && <p className="field-error">{errors.service}</p>}
            </div>

            <div className="mb-4">
              <label htmlFor="date" className="field-label">
                اليوم
              </label>
              <input
                id="date"
                name="date"
                type="date"
                min={today}
                className={`field-input ${errors.date ? "border-red-600 bg-red-50/40" : ""}`}
                value={values.date}
                onChange={(event) => update("date", event.target.value)}
                aria-invalid={Boolean(errors.date)}
              />
              {errors.date && <p className="field-error">{errors.date}</p>}
            </div>

            <fieldset className="mb-4">
              <legend className="field-label">الفترة</legend>
              <div className="flex flex-wrap gap-2.5">
                {periods.map((period) => (
                  <label
                    key={period.value}
                    className={`cursor-pointer rounded-xl border px-4 py-2.5 text-sm ${
                      values.period === period.value
                        ? "border-clinic-500 bg-clinic-50 font-bold text-clinic-700"
                        : "border-sand-200 bg-sand-50 text-clinic-900"
                    }`}
                  >
                    <input
                      type="radio"
                      name="period"
                      value={period.value}
                      className="sr-only"
                      checked={values.period === period.value}
                      onChange={() => update("period", period.value)}
                    />
                    {period.label}
                    <span className="ms-1 text-xs text-clinic-900/60">({period.time})</span>
                  </label>
                ))}
              </div>
              {errors.period && <p className="field-error">{errors.period}</p>}
            </fieldset>

            <div className="mb-4">
              <label htmlFor="notes" className="field-label">
                ملاحظات <span className="font-normal text-clinic-900/50">(اختياري)</span>
              </label>
              <textarea
                id="notes"
                name="notes"
                rows="3"
                className="field-input resize-y"
                placeholder="أي حاجة تحب الدكتور يعرفها قبل الكشف"
                value={values.notes}
                onChange={(event) => update("notes", event.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary w-full" disabled={status === "saving"}>
              {status === "saving" ? "بيتم تسجيل الحجز..." : "تأكيد الحجز"}
            </button>
            <p className="mt-3.5 text-center text-sm text-clinic-900/60">
              بياناتك بتستخدم لتأكيد الموعد بس، ومش بتتشارك مع أي حد.
            </p>
          </form>

          <div className="space-y-4">
            {booking && (
              <div className="rounded-2xl border border-clinic-100 bg-white p-6 shadow-card" aria-live="polite">
                <h3 className="text-lg font-bold text-clinic-900">ملخص الحجز</h3>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {[
                    ["الاسم", booking.name],
                    ["الموبايل", normalisePhone(booking.phone)],
                    ["الخدمة", booking.service],
                    ["اليوم", formatDate(booking.date)],
                    ["الفترة", booking.period]
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-3 border-b border-dashed border-sand-200 pb-2">
                      <dt className="text-clinic-900/60">{label}</dt>
                      <dd className="font-bold text-clinic-900">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href={whatsappHref} target="_blank" rel="noopener" className="btn mt-4 w-full bg-[#1f8f4e] text-white hover:bg-[#17743f]">
                  تأكيد على واتساب
                </a>
                <button type="button" onClick={reset} className="btn-ghost mt-2.5 w-full">
                  حجز جديد
                </button>
                <p className="mt-3.5 text-center text-xs text-clinic-900/60">
                  الموعد مش مؤكد غير لما العيادة ترد عليك.
                </p>
              </div>
            )}

            <div className="rounded-2xl border border-sand-200 bg-white p-6">
              <h3 className="text-lg font-bold text-clinic-900">قبل ما تيجي</h3>
              <ul className="mt-3 list-disc space-y-1.5 ps-5 text-sm text-clinic-900/70">
                <li>تعالى قبل الموعد بـ10 دقايق.</li>
                <li>هات أي أشعة أو روشتة قديمة معاك.</li>
                <li>لو عندك حساسية من دواء، قولها للدكتور.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
