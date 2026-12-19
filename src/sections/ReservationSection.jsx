import { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle2, AlertCircle } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Button from '../components/Button';
import { BRAND } from '../data/brand';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '19:00',
  guests: '2',
  requests: '',
};

const TIME_SLOTS = [
  '08:00',
  '09:30',
  '11:00',
  '12:30',
  '14:00',
  '16:00',
  '17:30',
  '19:00',
  '20:30',
  '21:30',
];

function validateForm(values) {
  const errors = {};
  const today = new Date().toISOString().split('T')[0];

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (digits.length < 8 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number (8–15 digits).';
  }

  if (!values.date) {
    errors.date = 'Please select a preferred date.';
  } else if (values.date < today) {
    errors.date = 'Please select today or a future date.';
  }

  if (!values.time) {
    errors.time = 'Please choose a time slot.';
  }

  const guestCount = Number(values.guests);
  if (!values.guests || Number.isNaN(guestCount) || guestCount < 1 || guestCount > 12) {
    errors.guests = 'Party size must be between 1 and 12 guests.';
  }

  return errors;
}

export default function ReservationSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData({ ...form });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const inputBase =
    'mt-2 w-full border bg-warm-cream/45 px-4 py-3 font-sans text-sm text-espresso placeholder:text-espresso/40 transition-colors focus:border-caramel focus:bg-soft-white focus:outline-none';

  return (
    <section
      id="reservation"
      aria-labelledby="reservation-heading"
      className="scroll-mt-20 bg-soft-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <div id="reservation-heading">
              <SectionHeader
                eyebrow="Table Reservation"
                heading="Reserve Your Escape."
                subtitle="Whether it is a quiet espresso morning, an unhurried brunch, or an evening dessert table, we would love to welcome you."
                align="left"
              />
            </div>

            <div data-reveal="fade-up" className="mt-9 space-y-5 border-t border-beige/65 pt-7">
              <div className="flex items-start gap-3.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden="true" />
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
                    Flexible Seating
                  </p>
                  <p className="mt-1 font-sans text-sm text-espresso/70">
                    Window salon tables, acoustic corners, and group lounges up to 12 guests.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden="true" />
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
                    Opening Hours
                  </p>
                  {BRAND.contact.hours.map((entry) => (
                    <p key={entry.days} className="mt-1 font-sans text-sm text-espresso/70">
                      {entry.days}: {entry.time}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden="true" />
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
                    Demo Notice
                  </p>
                  <p className="mt-1 font-sans text-sm text-espresso/70">
                    This reservation experience is a portfolio preview. Demo form: no real booking is made.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div data-reveal="fade-up" className="lg:col-span-7">
            <div className="border border-beige/75 bg-soft-white p-6 shadow-[0_24px_60px_-34px_rgba(43,30,26,0.22)] sm:p-10">
              {submittedData ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-center py-8 text-center"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-caramel/40 bg-warm-cream text-caramel">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-3xl font-medium text-espresso">
                    Request Received
                  </h3>
                  <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-espresso/75">
                    Thank you, <span className="font-semibold text-espresso">{submittedData.name}</span>. We logged your table preference for{' '}
                    <span className="font-medium text-espresso">{submittedData.guests} guest{submittedData.guests === '1' ? '' : 's'}</span> on{' '}
                    <span className="font-medium text-espresso">{submittedData.date}</span> at{' '}
                    <span className="font-medium text-espresso">{submittedData.time}</span>.
                  </p>

                  <p className="mt-5 border border-caramel/45 bg-warm-cream px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.14em] text-espresso">
                    Demo form: no real booking is made.
                  </p>

                  <Button type="button" variant="outline" className="mt-8" onClick={handleReset}>
                    Submit Another Demo Request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Table reservation demo form">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso/85"
                      >
                        Full Name <span className="text-caramel">*</span>
                      </label>
                      <input
                        id="res-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g. Aarav Kulkarni"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'res-name-error' : undefined}
                        className={`${inputBase} ${errors.name ? 'border-[#9B3B2E]' : 'border-beige'}`}
                      />
                      {errors.name && (
                        <p id="res-name-error" role="alert" className="mt-1.5 flex items-center gap-1.5 font-sans text-xs text-[#9B3B2E]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="res-email"
                        className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso/85"
                      >
                        Email <span className="text-caramel">*</span>
                      </label>
                      <input
                        id="res-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'res-email-error' : undefined}
                        className={`${inputBase} ${errors.email ? 'border-[#9B3B2E]' : 'border-beige'}`}
                      />
                      {errors.email && (
                        <p id="res-email-error" role="alert" className="mt-1.5 flex items-center gap-1.5 font-sans text-xs text-[#9B3B2E]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso/85"
                      >
                        Phone <span className="text-caramel">*</span>
                      </label>
                      <input
                        id="res-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98000 00000"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'res-phone-error' : undefined}
                        className={`${inputBase} ${errors.phone ? 'border-[#9B3B2E]' : 'border-beige'}`}
                      />
                      {errors.phone && (
                        <p id="res-phone-error" role="alert" className="mt-1.5 flex items-center gap-1.5 font-sans text-xs text-[#9B3B2E]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Guests */}
                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso/85"
                      >
                        Guests <span className="text-caramel">*</span>
                      </label>
                      <select
                        id="res-guests"
                        name="guests"
                        value={form.guests}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.guests)}
                        aria-describedby={errors.guests ? 'res-guests-error' : undefined}
                        className={`${inputBase} ${errors.guests ? 'border-[#9B3B2E]' : 'border-beige'}`}
                      >
                        {Array.from({ length: 12 }, (_, idx) => String(idx + 1)).map((count) => (
                          <option key={count} value={count}>
                            {count} {count === '1' ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                      {errors.guests && (
                        <p id="res-guests-error" role="alert" className="mt-1.5 flex items-center gap-1.5 font-sans text-xs text-[#9B3B2E]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.guests}
                        </p>
                      )}
                    </div>

                    {/* Date */}
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso/85"
                      >
                        Date <span className="text-caramel">*</span>
                      </label>
                      <input
                        id="res-date"
                        name="date"
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        value={form.date}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'res-date-error' : undefined}
                        className={`${inputBase} ${errors.date ? 'border-[#9B3B2E]' : 'border-beige'}`}
                      />
                      {errors.date && (
                        <p id="res-date-error" role="alert" className="mt-1.5 flex items-center gap-1.5 font-sans text-xs text-[#9B3B2E]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.date}
                        </p>
                      )}
                    </div>

                    {/* Time */}
                    <div>
                      <label
                        htmlFor="res-time"
                        className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso/85"
                      >
                        Time <span className="text-caramel">*</span>
                      </label>
                      <select
                        id="res-time"
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={errors.time ? 'res-time-error' : undefined}
                        className={`${inputBase} ${errors.time ? 'border-[#9B3B2E]' : 'border-beige'}`}
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p id="res-time-error" role="alert" className="mt-1.5 flex items-center gap-1.5 font-sans text-xs text-[#9B3B2E]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.time}
                        </p>
                      )}
                    </div>

                    {/* Special Requests */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="res-requests"
                        className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso/85"
                      >
                        Special Requests
                      </label>
                      <textarea
                        id="res-requests"
                        name="requests"
                        rows={3}
                        value={form.requests}
                        onChange={handleChange}
                        placeholder="Window seat, oat milk preference, celebration note..."
                        className={`${inputBase} resize-none border-beige`}
                      />
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <p className="font-sans text-xs text-espresso/60">
                      Demo form: no real booking is made.
                    </p>
                    <Button type="submit" variant="primary" className="w-full sm:w-auto">
                      Request Reservation
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
