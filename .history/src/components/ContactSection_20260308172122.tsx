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
      `https://wa.me/918099655099?text=${encodeURIComponent(msg)}`,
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
      `https://wa.me/918099655099?text=${encodeURIComponent(msg)}`,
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

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">

          {/* Clinic Appointment */}
          <div id="clinic-appointment-form" className="glass-card p-6 md:p-8">
            {/* FORM CODE REMAINS EXACTLY SAME */}
          </div>

          {/* Video Consultation */}
          <div id="video-consultation-form" className="glass-card p-6 md:p-8">
            {/* FORM CODE REMAINS EXACTLY SAME */}
          </div>
        </div>

        {/* GOOGLE MAPS INTEGRATION */}
        <div className="max-w-5xl mx-auto mt-16">
          <div className="glass-card p-6 md:p-8">

            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">
                  🏥 Care Charmalaya Tanuku
                </h3>
                <p className="text-sm text-muted-foreground">
                  Tanuku, West Godavari, Andhra Pradesh
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">

              {/* Map (UNCHANGED) */}
              <div className="h-80 rounded-2xl overflow-hidden shadow-xl">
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

              {/* Quick Actions */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    📍 Care Charmalaya Tanuku
                  </h4>

                  <p className="text-sm text-muted-foreground mb-3">
                    Suryalayam Street,Opposite To Bhavya Scaning Center<br />
                    Tanuku, West Godavari,Andhra Pradesh
                  </p>

                  {/* ADDED PHONE NUMBERS */}
                  <p className="text-sm text-muted-foreground mb-3">
                    📞 Mobile: +91 9440959692 <br />
                    ☎ Landline: 08819 222777
                  </p>

                  <p className="text-xs text-muted-foreground">
                    🕒 Mon-Sat: 10AM - 8:30  🕒 Sunday: 10:30am - 1:30pm
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=16.7537024,81.6826319`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center gap-2 p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-200/50 hover:border-blue-300/70 hover:shadow-lg transition-all text-blue-700 hover:text-blue-800 font-medium h-14"
                  >
                    Get Directions
                  </a>
                  
                  <a
                    href="https://wa.me/919440959692"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center gap-2 p-4 rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-200/50 hover:border-green-300/70 hover:shadow-lg transition-all text-green-700 hover:text-green-800 font-medium h-14"
                  >
                    WhatsApp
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