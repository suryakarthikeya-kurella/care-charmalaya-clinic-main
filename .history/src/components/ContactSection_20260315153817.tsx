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

  const [activeForm, setActiveForm] = useState("clinic");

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

        <div className="text-center max-w-2xl mx-auto mb-12">

          <span className="text-primary font-semibold text-sm uppercase">
            Contact Us
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold">
            Book Your Consultation
          </h2>

        </div>

        {/* FORM SWITCH BUTTONS */}

        <div className="flex justify-center gap-4 mb-8">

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

        <div className="max-w-4xl mx-auto">

          {/* CLINIC FORM */}

          {activeForm === "clinic" && (
            <div
              id="clinic-appointment-form"
              className="glass-card p-6 md:p-8"
            >

              <h3 className="font-bold mb-6 text-xl">
                Clinic Appointment
              </h3>

              <form onSubmit={submitClinic} className="space-y-4">

                <input
                  placeholder="Full Name"
                  value={clinicForm.name}
                  onChange={(e) =>
                    setClinicForm({ ...clinicForm, name: e.target.value })
                  }
                  className={inputClass}
                  required
                />

                <input
                  placeholder="Phone"
                  value={clinicForm.phone}
                  onChange={(e) =>
                    setClinicForm({ ...clinicForm, phone: e.target.value })
                  }
                  className={inputClass}
                  required
                />

                <textarea
                  placeholder="Concern"
                  value={clinicForm.concern}
                  onChange={(e) =>
                    setClinicForm({ ...clinicForm, concern: e.target.value })
                  }
                  className={inputClass}
                />

                <button
                  type="submit"
                  className="w-full gradient-primary text-white py-3 rounded-xl"
                >
                  Send via WhatsApp
                </button>

              </form>

            </div>
          )}

          {/* VIDEO CONSULTATION FORM */}

          {activeForm === "video" && (
            <div
              id="video-consultation-form"
              className="glass-card p-6 md:p-8"
            >

              <h3 className="font-bold mb-6 text-xl">
                Video Consultation
              </h3>

              <form onSubmit={submitVideo} className="space-y-4">

                <input
                  placeholder="Full Name"
                  value={videoForm.name}
                  onChange={(e) =>
                    setVideoForm({ ...videoForm, name: e.target.value })
                  }
                  className={inputClass}
                  required
                />

                <input
                  placeholder="WhatsApp Number"
                  value={videoForm.phone}
                  onChange={(e) =>
                    setVideoForm({ ...videoForm, phone: e.target.value })
                  }
                  className={inputClass}
                  required
                />

                <textarea
                  placeholder="Concern"
                  value={videoForm.concern}
                  onChange={(e) =>
                    setVideoForm({ ...videoForm, concern: e.target.value })
                  }
                  className={inputClass}
                />

                {/* PAYMENT WORKFLOW */}

                <div className="p-4 rounded-xl bg-muted/50 space-y-3">

                  <p className="font-medium">Payment ₹500</p>

                  <p className="text-sm">
                    📞 8297022777 | 💰 care@ybl
                  </p>

                  <select
                    value={videoForm.paymentStatus}
                    onChange={(e) =>
                      setVideoForm({
                        ...videoForm,
                        paymentStatus: e.target.value
                      })
                    }
                    className={inputClass}
                  >
                    <option value="not_paid">Not Paid</option>
                    <option value="paid">Paid</option>
                  </select>

                  {videoForm.paymentStatus === "paid" && (
                    <input
                      placeholder="Transaction ID"
                      value={videoForm.transactionId}
                      onChange={(e) =>
                        setVideoForm({
                          ...videoForm,
                          transactionId: e.target.value
                        })
                      }
                      className={inputClass}
                    />
                  )}

                </div>

                <button
                  type="submit"
                  className="w-full gradient-primary text-white py-3 rounded-xl"
                >
                  Send via WhatsApp
                </button>

              </form>

            </div>
          )}

        </div>

        {/* MAP SECTION RESTORED */}

        <div className="max-w-5xl mx-auto mt-16">

          <div className="glass-card p-6 md:p-8">

            <div className="flex items-center gap-3 mb-6">

              <MapPin className="w-6 h-6" />

              <h3 className="text-xl font-bold">
                Care Charmalaya Tanuku
              </h3>

            </div>

            <div className="grid md:grid-cols-2 gap-6">

              <iframe
                src="https://www.google.com/maps?q=16.7537024,81.6826319&z=15&output=embed"
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
              ></iframe>

              <div>

                <p>
                  Suryalayam Street, Opposite Bhavya Scanning Center
                  Tanuku, West Godavari
                </p>

                <p className="mt-4">
                  📞 Mobile: +91 8297022777
                </p>

                <p>
                  ☎ Landline: 08819 222777
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ContactSection;