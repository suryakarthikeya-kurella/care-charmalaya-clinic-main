import { useState, FormEvent } from "react";
import { Phone, Video, Send, MapPin } from "lucide-react";

interface FormData {
  name: string;
  phone: string;
  concern: string;
  paymentStatus: string;
  transactionId: string;
}

const initialForm: FormData = {
  name: "",
  phone: "",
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
          <h2 className="text-3xl font-bold">
            Book Your Consultation
          </h2>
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

        {/* CLINIC FORM */}

        {activeForm === "clinic" && (
          <div
            id="clinic-appointment-form"
            className="max-w-3xl mx-auto glass-card p-8"
          >

            <h3 className="font-bold text-xl mb-6">
              Clinic Appointment
            </h3>

            <form
              onSubmit={(e) =>
                handleSubmit(e, clinicForm, "clinic")
              }
              className="space-y-4"
            >

              <input
                placeholder="Full Name"
                value={clinicForm.name}
                onChange={(e) =>
                  setClinicForm({
                    ...clinicForm,
                    name: e.target.value
                  })
                }
                className={input}
                required
              />

              <input
                placeholder="Phone Number"
                value={clinicForm.phone}
                onChange={(e) =>
                  setClinicForm({
                    ...clinicForm,
                    phone: e.target.value
                  })
                }
                className={input}
                required
              />

              <textarea
                placeholder="Concern"
                value={clinicForm.concern}
                onChange={(e) =>
                  setClinicForm({
                    ...clinicForm,
                    concern: e.target.value
                  })
                }
                className={input}
              />

              {/* PAYMENT */}

              <div className="p-4 rounded-xl bg-muted/40 space-y-3">

                <p className="font-medium">
                  Consultation Fee: ₹500
                </p>

                <p className="text-sm">
                  UPI: care@ybl
                </p>

                <select
                  className={input}
                  value={clinicForm.paymentStatus}
                  onChange={(e) =>
                    setClinicForm({
                      ...clinicForm,
                      paymentStatus: e.target.value
                    })
                  }
                >
                  <option value="not_paid">Not Paid</option>
                  <option value="paid">Paid</option>
                </select>

                {clinicForm.paymentStatus === "paid" && (
                  <input
                    placeholder="Transaction ID"
                    className={input}
                    onChange={(e) =>
                      setClinicForm({
                        ...clinicForm,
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
        )}

        {/* VIDEO CONSULTATION FORM */}

        {activeForm === "video" && (
          <div
            id="video-consultation-form"
            className="max-w-3xl mx-auto glass-card p-8"
          >

            <h3 className="font-bold text-xl mb-6">
              Video Consultation
            </h3>

            <form
              onSubmit={(e) =>
                handleSubmit(e, videoForm, "video")
              }
              className="space-y-4"
            >

              <input
                placeholder="Full Name"
                value={videoForm.name}
                onChange={(e) =>
                  setVideoForm({
                    ...videoForm,
                    name: e.target.value
                  })
                }
                className={input}
                required
              />

              <input
                placeholder="WhatsApp Number"
                value={videoForm.phone}
                onChange={(e) =>
                  setVideoForm({
                    ...videoForm,
                    phone: e.target.value
                  })
                }
                className={input}
                required
              />

              <textarea
                placeholder="Concern"
                value={videoForm.concern}
                onChange={(e) =>
                  setVideoForm({
                    ...videoForm,
                    concern: e.target.value
                  })
                }
                className={input}
              />

              {/* PAYMENT */}

              <div className="p-4 rounded-xl bg-muted/40 space-y-3">

                <p className="font-medium">
                  Consultation Fee: ₹500
                </p>

                <p className="text-sm">
                  UPI: care@ybl
                </p>

                <select
                  className={input}
                  value={videoForm.paymentStatus}
                  onChange={(e) =>
                    setVideoForm({
                      ...videoForm,
                      paymentStatus: e.target.value
                    })
                  }
                >
                  <option value="not_paid">Not Paid</option>
                  <option value="paid">Paid</option>
                </select>

                {videoForm.paymentStatus === "paid" && (
                  <input
                    placeholder="Transaction ID"
                    className={input}
                    onChange={(e) =>
                      setVideoForm({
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
        )}

      </div>

    </section>
  );
}