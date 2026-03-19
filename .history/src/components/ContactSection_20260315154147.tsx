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

export default function ContactSection() {

  const [activeForm, setActiveForm] = useState("clinic");

  const [clinicForm, setClinicForm] = useState(initialForm);
  const [videoForm, setVideoForm] = useState(initialForm);

  const input =
    "w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:ring-2 focus:ring-primary/20 outline-none";

  const sendWhatsApp = (message: string) => {
    window.open(
      `https://wa.me/918297022777?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const handleSubmit = (e: FormEvent, form: FormData, type: string) => {
    e.preventDefault();

    const msg = `Hello CARE CHARMALAYA,

${type === "clinic" ? "🏥 CLINIC APPOINTMENT" : "🎥 VIDEO CONSULTATION"}

Name: ${form.name}
Phone: ${form.phone}
Age: ${form.age}
Gender: ${form.gender}
City: ${form.city}
Preferred Date: ${form.date}
Preferred Time: ${form.time}

Concern: ${form.concern}

Payment Status: ${form.paymentStatus === "paid" ? "Paid" : "Not Paid"}
Transaction ID: ${form.transactionId || "N/A"}
`;

    sendWhatsApp(msg);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container mx-auto">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Book Your Consultation</h2>
        </div>

        {/* FORM SWITCH BUTTONS */}

        <div className="flex justify-center gap-4 mb-8">

          <button
            onClick={() => setActiveForm("clinic")}
            className={`px-6 py-3 rounded-xl flex items-center gap-2 ${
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
            className={`px-6 py-3 rounded-xl flex items-center gap-2 ${
              activeForm === "video"
                ? "gradient-primary text-white"
                : "bg-muted"
            }`}
          >
            <Video className="w-4 h-4" />
            Video Consultation
          </button>

        </div>

        {/* FORMS */}

        <div className="max-w-3xl mx-auto glass-card p-8">

          <form
            onSubmit={(e) =>
              handleSubmit(
                e,
                activeForm === "clinic" ? clinicForm : videoForm,
                activeForm
              )
            }
            className="space-y-4"
          >

            <input
              placeholder="Full Name"
              value={
                activeForm === "clinic"
                  ? clinicForm.name
                  : videoForm.name
              }
              onChange={(e) =>
                activeForm === "clinic"
                  ? setClinicForm({ ...clinicForm, name: e.target.value })
                  : setVideoForm({ ...videoForm, name: e.target.value })
              }
              className={input}
              required
            />

            <input
              placeholder="Phone / WhatsApp"
              value={
                activeForm === "clinic"
                  ? clinicForm.phone
                  : videoForm.phone
              }
              onChange={(e) =>
                activeForm === "clinic"
                  ? setClinicForm({ ...clinicForm, phone: e.target.value })
                  : setVideoForm({ ...videoForm, phone: e.target.value })
              }
              className={input}
              required
            />

            <textarea
              placeholder="Concern"
              value={
                activeForm === "clinic"
                  ? clinicForm.concern
                  : videoForm.concern
              }
              onChange={(e) =>
                activeForm === "clinic"
                  ? setClinicForm({
                      ...clinicForm,
                      concern: e.target.value
                    })
                  : setVideoForm({
                      ...videoForm,
                      concern: e.target.value
                    })
              }
              className={input}
            />

            {/* PAYMENT SECTION */}

            <div className="p-4 bg-muted/40 rounded-xl space-y-3">

              <p className="font-medium">
                Consultation Fee: ₹500
              </p>

              <p className="text-sm">
                UPI: care@ybl
              </p>

              <select
                className={input}
                value={
                  activeForm === "clinic"
                    ? clinicForm.paymentStatus
                    : videoForm.paymentStatus
                }
                onChange={(e) =>
                  activeForm === "clinic"
                    ? setClinicForm({
                        ...clinicForm,
                        paymentStatus: e.target.value
                      })
                    : setVideoForm({
                        ...videoForm,
                        paymentStatus: e.target.value
                      })
                }
              >
                <option value="not_paid">Not Paid</option>
                <option value="paid">Paid</option>
              </select>

              {(activeForm === "clinic"
                ? clinicForm.paymentStatus
                : videoForm.paymentStatus) === "paid" && (
                <input
                  placeholder="Transaction ID"
                  className={input}
                  onChange={(e) =>
                    activeForm === "clinic"
                      ? setClinicForm({
                          ...clinicForm,
                          transactionId: e.target.value
                        })
                      : setVideoForm({
                          ...videoForm,
                          transactionId: e.target.value
                        })
                  }
                />
              )}

            </div>

            <button className="w-full gradient-primary text-white py-3 rounded-xl flex items-center justify-center gap-2">
              <Send className="w-4 h-4" />
              Send via WhatsApp
            </button>

          </form>

        </div>

        {/* MAP + LOCATION CARD */}

        <div className="max-w-5xl mx-auto mt-16 glass-card p-8">

          <div className="grid md:grid-cols-2 gap-6">

            <iframe
              src="https://www.google.com/maps?q=16.7537024,81.6826319&z=15&output=embed"
              className="w-full h-80 rounded-xl"
              loading="lazy"
            />

            <div className="space-y-4">

              <div className="p-4 border rounded-xl bg-muted/20">

                <h3 className="font-bold flex items-center gap-2">
                  📍 Care Charmalaya Tanuku
                </h3>

                <p className="text-sm text-muted-foreground mt-2">
                  Suryalayam Street, Opposite Bhavya Scanning Center
                  Tanuku, West Godavari, Andhra Pradesh
                </p>

                <p className="mt-3 text-sm">
                  📞 Mobile: +91 8297022777
                </p>

                <p className="text-sm">
                  ☎ Landline: 08819 222777
                </p>

                <p className="text-sm mt-2">
                  🕒 Mon-Sat: 8:00 AM - 8:00 PM
                </p>

                <p className="text-sm">
                  🕒 Sunday: 10:30 AM - 1:30 PM
                </p>

              </div>

              <div className="grid grid-cols-2 gap-4">

                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=16.7537024,81.6826319"
                  target="_blank"
                  className="p-4 text-center rounded-xl border bg-blue-50"
                >
                  Get Directions
                </a>

                <a
                  href="https://wa.me/918297022777"
                  target="_blank"
                  className="p-4 text-center rounded-xl border bg-green-50"
                >
                  WhatsApp
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}