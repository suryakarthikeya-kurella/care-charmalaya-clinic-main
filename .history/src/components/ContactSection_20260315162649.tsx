import { useState, FormEvent } from "react";
import { Phone, Video, Send, MapPin, CheckCircle2 } from "lucide-react";

interface FormData {
  name: string;
  phone: string;
  age: string;
  gender: string;
  city: string;
  date: string;
  time: string;
  concern: string;
  paymentStatus: string;
  transactionId: string;
}

const initialForm: FormData = {
  name: "",
  phone: "",
  age: "",
  gender: "",
  city: "",
  date: "",
  time: "",
  concern: "",
  paymentStatus: "not_paid",
  transactionId: "",
};

/* ─── Shared field components ─────────────────────────────────────── */

const inputClass =
  "w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-primary/25 focus:border-primary outline-none transition-all";

const labelClass = "block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5";

const FieldRow = ({ children }: { children: React.ReactNode }) => (
  <div className="grid grid-cols-2 gap-3">{children}</div>
);

const Field = ({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) => (
  <div className={full ? "col-span-2" : ""}>
    <label className={labelClass}>{label}</label>
    {children}
  </div>
);

/* ─── Time slot select ─────────────────────────────────────────────── */
const TimeSelect = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) => (
  <select value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
    <option value="">Select slot</option>
    <option value="Morning (10:00 AM - 1:30 PM)">Morning · 10 AM – 1:30 PM</option>
    <option value="Evening (6:00 PM - 8:00 PM)">Evening · 6 PM – 8 PM</option>
  </select>
);

/* ─── Section header ───────────────────────────────────────────────── */
const FormHeader = ({
  icon,
  title,
  sub,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  sub: string;
  color: string;
}) => (
  <div className={`flex items-center gap-4 mb-6 pb-5 border-b border-border`}>
    <div
      className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}
    >
      {icon}
    </div>
    <div>
      <h3 className="text-base font-bold text-foreground leading-tight">{title}</h3>
      <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
    </div>
  </div>
);

/* ─── Submit button ─────────────────────────────────────────────────── */
const SubmitBtn = ({ label }: { label: string }) => (
  <button
    type="submit"
    className="w-full mt-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl gradient-primary text-primary-foreground text-sm font-semibold shadow-md hover:shadow-lg active:scale-[0.98] transition-all"
  >
    <Send className="w-4 h-4" />
    {label}
  </button>
);

/* ─── Main Component ────────────────────────────────────────────────── */
const ContactSection = () => {
  const [clinicForm, setClinicForm] = useState(initialForm);
  const [videoForm, setVideoForm] = useState(initialForm);

  const setC = (k: keyof FormData, v: string) =>
    setClinicForm((f) => ({ ...f, [k]: v }));
  const setV = (k: keyof FormData, v: string) =>
    setVideoForm((f) => ({ ...f, [k]: v }));

  const submitClinic = (e: FormEvent) => {
    e.preventDefault();
    const f = clinicForm;
    const msg = `Hello CARE CHARMALAYA,\n\n🏥 NEW CLINIC APPOINTMENT REQUEST\n\nName: ${f.name}\nPhone: ${f.phone}\nAge: ${f.age}\nGender: ${f.gender}\nCity: ${f.city}\nPreferred Date: ${f.date}\nPreferred Time: ${f.time}\n\nConcern: ${f.concern}`;
    window.open(`https://wa.me/918297022777?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const submitVideo = (e: FormEvent) => {
    e.preventDefault();
    const f = videoForm;
    const msg = `Hello CARE CHARMALAYA,\n\n🎥 NEW VIDEO CONSULTATION REQUEST\n\nName: ${f.name}\nWhatsApp: ${f.phone}\nAge: ${f.age}\nGender: ${f.gender}\nCity: ${f.city}\nPreferred Date: ${f.date}\nPreferred Time: ${f.time}\n\nConcern: ${f.concern}\n\nPlatform: WhatsApp Video\nFee: ₹500\nPayment Status: ${f.paymentStatus === "paid" ? "Paid ✅" : "Not Paid"}\nTransaction ID: ${f.transactionId || "N/A"}`;
    window.open(`https://wa.me/918297022777?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container mx-auto">
        {/* Section heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-primary font-semibold text-xs tracking-widest uppercase">
            Contact Us
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
            Book Your Consultation
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Choose a clinic visit or video call — we'll confirm your slot via WhatsApp.
          </p>
        </div>

        {/* ── Two forms side by side ── */}
        <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto items-start">

          {/* ── Clinic Appointment ── */}
          <div id="clinic-appointment-form" className="glass-card p-6 md:p-7">
            <FormHeader
              icon={<Phone className="w-5 h-5 text-primary-foreground" />}
              title="Clinic Appointment"
              sub="Visit us at our hospital in Tanuku"
              color="gradient-primary"
            />

            <form onSubmit={submitClinic} className="space-y-3.5">
              <FieldRow>
                <Field label="Full Name">
                  <input
                    value={clinicForm.name}
                    onChange={(e) => setC("name", e.target.value)}
                    placeholder="Your name"
                    className={inputClass}
                    required
                  />
                </Field>
                <Field label="Phone">
                  <input
                    value={clinicForm.phone}
                    onChange={(e) => setC("phone", e.target.value)}
                    placeholder="+91 00000 00000"
                    className={inputClass}
                    required
                  />
                </Field>
              </FieldRow>

              <FieldRow>
                <Field label="Age">
                  <input
                    value={clinicForm.age}
                    onChange={(e) => setC("age", e.target.value)}
                    placeholder="e.g. 32"
                    className={inputClass}
                  />
                </Field>
                <Field label="Gender">
                  <select
                    value={clinicForm.gender}
                    onChange={(e) => setC("gender", e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </Field>
              </FieldRow>

              <div>
                <Field label="City" full>
                  <input
                    value={clinicForm.city}
                    onChange={(e) => setC("city", e.target.value)}
                    placeholder="Your city"
                    className={inputClass}
                  />
                </Field>
              </div>

              <FieldRow>
                <Field label="Preferred Date">
                  <input
                    type="date"
                    value={clinicForm.date}
                    onChange={(e) => setC("date", e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field label="Preferred Time">
                  <TimeSelect value={clinicForm.time} onChange={(v) => setC("time", v)} />
                </Field>
              </FieldRow>

              <div>
                <Field label="Concern / Symptoms" full>
                  <textarea
                    value={clinicForm.concern}
                    onChange={(e) => setC("concern", e.target.value)}
                    placeholder="Briefly describe your concern…"
                    className={inputClass}
                    rows={3}
                  />
                </Field>
              </div>

              <SubmitBtn label="Send via WhatsApp" />
            </form>
          </div>

          {/* ── Video Consultation ── */}
          <div id="video-consultation-form" className="glass-card p-6 md:p-7">
            <FormHeader
              icon={<Video className="w-5 h-5 text-primary-foreground" />}
              title="Video Consultation"
              sub="WhatsApp Video · Fee ₹500"
              color="gradient-primary"
            />

            <form onSubmit={submitVideo} className="space-y-3.5">
              <FieldRow>
                <Field label="Full Name">
                  <input
                    value={videoForm.name}
                    onChange={(e) => setV("name", e.target.value)}
                    placeholder="Your name"
                    className={inputClass}
                    required
                  />
                </Field>
                <Field label="WhatsApp No.">
                  <input
                    value={videoForm.phone}
                    onChange={(e) => setV("phone", e.target.value)}
                    placeholder="+91 00000 00000"
                    className={inputClass}
                    required
                  />
                </Field>
              </FieldRow>

              <FieldRow>
                <Field label="Age">
                  <input
                    value={videoForm.age}
                    onChange={(e) => setV("age", e.target.value)}
                    placeholder="e.g. 32"
                    className={inputClass}
                  />
                </Field>
                <Field label="Gender">
                  <select
                    value={videoForm.gender}
                    onChange={(e) => setV("gender", e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </Field>
              </FieldRow>

              <div>
                <Field label="City" full>
                  <input
                    value={videoForm.city}
                    onChange={(e) => setV("city", e.target.value)}
                    placeholder="Your city"
                    className={inputClass}
                  />
                </Field>
              </div>

              <FieldRow>
                <Field label="Preferred Date">
                  <input
                    type="date"
                    value={videoForm.date}
                    onChange={(e) => setV("date", e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field label="Preferred Time">
                  <TimeSelect value={videoForm.time} onChange={(v) => setV("time", v)} />
                </Field>
              </FieldRow>

              <div>
                <Field label="Concern / Symptoms" full>
                  <textarea
                    value={videoForm.concern}
                    onChange={(e) => setV("concern", e.target.value)}
                    placeholder="Briefly describe your concern…"
                    className={inputClass}
                    rows={3}
                  />
                </Field>
              </div>

              {/* Payment block */}
              <div className="rounded-xl border border-primary/15 bg-primary/4 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-foreground">Consultation Fee</p>
                  <span className="text-sm font-bold text-primary">₹500</span>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  Pay via UPI to{" "}
                  <span className="font-semibold text-foreground">care@ybl</span>{" "}
                  or call{" "}
                  <span className="font-semibold text-foreground">8297022777</span>
                </p>

                <FieldRow>
                  <Field label="Payment Status">
                    <select
                      value={videoForm.paymentStatus}
                      onChange={(e) => setV("paymentStatus", e.target.value)}
                      className={inputClass}
                    >
                      <option value="not_paid">Not Paid</option>
                      <option value="paid">Paid ✅</option>
                    </select>
                  </Field>

                  <Field label="Transaction ID">
                    <input
                      value={videoForm.transactionId}
                      onChange={(e) => setV("transactionId", e.target.value)}
                      placeholder={
                        videoForm.paymentStatus === "paid" ? "Enter Txn ID" : "—"
                      }
                      disabled={videoForm.paymentStatus !== "paid"}
                      className={`${inputClass} disabled:opacity-40 disabled:cursor-not-allowed`}
                    />
                  </Field>
                </FieldRow>

                {videoForm.paymentStatus === "paid" && videoForm.transactionId && (
                  <p className="flex items-center gap-1.5 text-xs text-green-600 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Payment recorded
                  </p>
                )}
              </div>

              <SubmitBtn label="Send via WhatsApp" />
            </form>
          </div>
        </div>

        {/* ── Map ── */}
        <div className="max-w-5xl mx-auto mt-10">
          <div className="glass-card p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl gradient-primary flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">Care Charmalaya Tanuku</h3>
                <p className="text-xs text-muted-foreground">
                  Tanuku, West Godavari, Andhra Pradesh
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="h-72 rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.5!2d81.6826319!3d16.7537024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37b7fa8c756625%3A0x33a0a27d01e8b796!2sCare%20Charmalaya%20Tanuku!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Care Charmalaya Tanuku"
                />
              </div>

              <div className="space-y-4 flex flex-col justify-between">
                <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-2">
                  <p className="text-sm font-semibold text-foreground">📍 Address</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Suryalayam Street, Opposite Bhavya Scanning Center
                    <br />
                    Tanuku, West Godavari, Andhra Pradesh
                  </p>
                  <div className="pt-1 border-t border-border text-sm text-muted-foreground space-y-0.5">
                    <p>📞 +91 8297022777</p>
                    <p>☎ 08819 222777</p>
                  </div>
                  <p className="text-xs text-muted-foreground pt-1 border-t border-border">
                    🕒 Mon–Sat: 8:00 AM – 8:00 PM &nbsp;|&nbsp; Sun: 10:30 AM – 1:30 PM
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=16.7537024,81.6826319"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-blue-50 border border-blue-200/60 hover:bg-blue-100 hover:border-blue-300 transition-all text-blue-700 text-sm font-semibold"
                  >
                    🗺 Get Directions
                  </a>
                  <a
                    href="https://wa.me/918297022777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-green-50 border border-green-200/60 hover:bg-green-100 hover:border-green-300 transition-all text-green-700 text-sm font-semibold"
                  >
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;