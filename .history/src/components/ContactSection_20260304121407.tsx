import { useState, FormEvent } from "react";
import { Phone, Video, Send } from "lucide-react";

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

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <label className={labelClass}>
                    Full Name
                  </label>

                  <input
                    value={clinicForm.name}
                    onChange={e =>
                      setClinicForm({
                        ...clinicForm,
                        name: e.target.value
                      })
                    }
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Phone
                  </label>

                  <input
                    value={clinicForm.phone}
                    onChange={e =>
                      setClinicForm({
                        ...clinicForm,
                        phone: e.target.value
                      })
                    }
                    className={inputClass}
                    required
                  />
                </div>

              </div>

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <label className={labelClass}>
                    Age
                  </label>

                  <input
                    value={clinicForm.age}
                    onChange={e =>
                      setClinicForm({
                        ...clinicForm,
                        age: e.target.value
                      })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Gender
                  </label>

                  <select
                    value={clinicForm.gender}
                    onChange={e =>
                      setClinicForm({
                        ...clinicForm,
                        gender: e.target.value
                      })
                    }
                    className={inputClass}
                  >
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>

                </div>

              </div>

              <div>
                <label className={labelClass}>
                  City
                </label>

                <input
                  value={clinicForm.city}
                  onChange={e =>
                    setClinicForm({
                      ...clinicForm,
                      city: e.target.value
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <label className={labelClass}>
                    Preferred Date
                  </label>

                  <input
                    type="date"
                    value={clinicForm.date}
                    onChange={e =>
                      setClinicForm({
                        ...clinicForm,
                        date: e.target.value
                      })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Preferred Time
                  </label>

                  <div className="grid grid-cols-2 gap-2">

                    <button
                      type="button"
                      onClick={() =>
                        setClinicForm({
                          ...clinicForm,
                          time: "Morning (10:00 AM - 1:30 PM)"
                        })
                      }
                      className={`px-3 py-2 rounded-xl border text-xs font-medium transition ${
                        clinicForm.time === "Morning (10:00 AM - 1:30 PM)"
                          ? "bg-primary text-white border-primary"
                          : "border-border hover:border-primary hover:text-primary"
                      }`}
                    >
                      Morning
                      <div className="text-[10px] opacity-70">
                        10:00–1:30
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setClinicForm({
                          ...clinicForm,
                          time: "Evening (6:00 PM - 8:30 PM)"
                        })
                      }
                      className={`px-3 py-2 rounded-xl border text-xs font-medium transition ${
                        clinicForm.time === "Evening (6:00 PM - 8:30 PM)"
                          ? "bg-primary text-white border-primary"
                          : "border-border hover:border-primary hover:text-primary"
                      }`}
                    >
                      Evening
                      <div className="text-[10px] opacity-70">
                        6:00–8:30
                      </div>
                    </button>

                  </div>
                </div>

              </div>

              <div>
                <label className={labelClass}>
                  Concern
                </label>

                <textarea
                  value={clinicForm.concern}
                  onChange={e =>
                    setClinicForm({
                      ...clinicForm,
                      concern: e.target.value
                    })
                  }
                  className={inputClass}
                  rows={3}
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl gradient-primary text-primary-foreground font-semibold shadow-lg hover:shadow-xl transition-shadow"
              >
                <Send className="w-4 h-4" />
                Send via WhatsApp
              </button>

            </form>
          </div>


          {/* Video Consultation */}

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

              {/* SAME fields as before */}

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <label className={labelClass}>Full Name</label>
                  <input
                    value={videoForm.name}
                    onChange={e =>
                      setVideoForm({
                        ...videoForm,
                        name: e.target.value
                      })
                    }
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>WhatsApp No.</label>
                  <input
                    value={videoForm.phone}
                    onChange={e =>
                      setVideoForm({
                        ...videoForm,
                        phone: e.target.value
                      })
                    }
                    className={inputClass}
                    required
                  />
                </div>

              </div>

              <div className="grid grid-cols-2 gap-2">

                <button
                  type="button"
                  onClick={() =>
                    setVideoForm({
                      ...videoForm,
                      time: "Morning (10:00 AM - 1:30 PM)"
                    })
                  }
                  className={`px-3 py-2 rounded-xl border text-xs font-medium transition ${
                    videoForm.time === "Morning (10:00 AM - 1:30 PM)"
                      ? "bg-primary text-white border-primary"
                      : "border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  Morning
                  <div className="text-[10px] opacity-70">
                    10:00–1:30
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setVideoForm({
                      ...videoForm,
                      time: "Evening (6:00 PM - 8:30 PM)"
                    })
                  }
                  className={`px-3 py-2 rounded-xl border text-xs font-medium transition ${
                    videoForm.time === "Evening (6:00 PM - 8:30 PM)"
                      ? "bg-primary text-white border-primary"
                      : "border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  Evening
                  <div className="text-[10px] opacity-70">
                    6:00–8:30
                  </div>
                </button>

              </div>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;