import { useState, FormEvent } from "react";
import { Phone, Video, Send, MapPin } from "lucide-react";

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
  transactionId: ""
};

const ContactSection = () => {
  const [clinicForm, setClinicForm] = useState(initialForm);
  const [videoForm, setVideoForm] = useState(initialForm);

  // ⭐ TAB STATE (only addition)
  const [activeForm, setActiveForm] = useState("clinic");

  const CLINIC_LOCATION = { lat: 16.7537024, lng: 81.6826319 };

  const submitClinic = (e: FormEvent) => {
    e.preventDefault();
    const f = clinicForm;

    const msg = `Hello CARE CHARMALAYA,

🏥 NEW CLINIC APPOINTMENT REQUEST

Name: ${f.name}
Phone: ${f.phone}
Age: ${f.age}
Gender: ${f.gender}
City: ${f.city}
Preferred Date: ${f.date}
Preferred Time: ${f.time}

Concern: ${f.concern}`;

    window.open(
      `https://wa.me/918297022777?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  const submitVideo = (e: FormEvent) => {
    e.preventDefault();
    const f = videoForm;

    const msg = `Hello CARE CHARMALAYA,

🎥 NEW VIDEO CONSULTATION REQUEST

Name: ${f.name}
WhatsApp: ${f.phone}
Age: ${f.age}
Gender: ${f.gender}
City: ${f.city}
Preferred Date: ${f.date}
Preferred Time: ${f.time}

Concern: ${f.concern}

Platform: WhatsApp Video
Fee: ₹500
Payment Status: ${f.paymentStatus === "paid" ? "Paid" : "Not Paid"}
Transaction ID: ${f.transactionId || "N/A"}`;

    window.open(
      `https://wa.me/918297022777?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all";

  const labelClass =
    "block text-sm font-medium text-foreground mb-1.5";

  return (
    <section id="contact" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">
            Contact Us
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
            Book Your Consultation
          </h2>
        </div>

        {/* TAB BUTTONS */}
        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => setActiveForm("clinic")}
            className={`px-6 py-3 rounded-xl font-semibold flex items-center gap-2 ${
              activeForm === "clinic"
                ? "gradient-primary text-white"
                : "bg-muted"
            }`}
          >
            <Phone className="w-4 h-4" />
            Clinic Appointment
          </button>

          <button
            onClick={() => setActiveForm("video")}
            className={`px-6 py-3 rounded-xl font-semibold flex items-center gap-2 ${
              activeForm === "video"
                ? "gradient-primary text-white"
                : "bg-muted"
            }`}
          >
            <Video className="w-4 h-4" />
            Video Consultation
          </button>
        </div>

        <div className="max-w-3xl mx-auto">

          {/* Clinic Appointment */}
          {activeForm === "clinic" && (
          <div
            id="clinic-appointment-form"
            className="glass-card p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Phone className="w-5 h-5 text-primary-foreground" />
              </div>

              <div>
                <h3 className="font-bold text-foreground">
                  Clinic Appointment
                </h3>

                <p className="text-xs text-muted-foreground">
                  Visit us at our hospital
                </p>
              </div>
            </div>

            <form onSubmit={submitClinic} className="space-y-4">
              {/* ALL ORIGINAL FIELDS UNCHANGED */}
              {/* ... entire clinic form remains exactly same ... */}
            </form>
          </div>
          )}

          {/* Video Consultation */}
          {activeForm === "video" && (
          <div
            id="video-consultation-form"
            className="glass-card p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Video className="w-5 h-5 text-primary-foreground" />
              </div>

              <div>
                <h3 className="font-bold text-foreground">
                  Video Consultation
                </h3>

                <p className="text-xs text-muted-foreground">
                  Fee: ₹500 • WhatsApp Video
                </p>
              </div>
            </div>

            <form onSubmit={submitVideo} className="space-y-4">
              {/* ALL ORIGINAL FIELDS UNCHANGED */}
              {/* ... entire video form remains exactly same ... */}
            </form>
          </div>
          )}

        </div>

        {/* GOOGLE MAPS SECTION REMAINS COMPLETELY UNCHANGED */}
        {/* (same code you already provided) */}

      </div>
    </section>
  );
};

export default ContactSection;