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
      `https://wa.me/9182970222777?text=${encodeURIComponent(msg)}`,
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
      `https://wa.me/9182970222777?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none";

  const labelClass = "block text-sm font-medium mb-1.5";

  return (
    <section id="contact" className="py-20 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">

        {/* Title */}

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-3">
            Book Your Consultation
          </h2>
          <p className="text-muted-foreground">
            Visit the clinic or consult through WhatsApp video
          </p>
        </div>

        {/* Cards */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Clinic Card */}

          <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition p-8 border">

            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
                <Phone className="text-white" />
              </div>

              <div>
                <h3 className="text-xl font-bold">Clinic Appointment</h3>
                <p className="text-sm text-muted-foreground">
                  Visit our hospital
                </p>
              </div>
            </div>

            <form onSubmit={submitClinic} className="space-y-5">

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <label className={labelClass}>Full Name</label>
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
                  <label className={labelClass}>Phone</label>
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
                  <label className={labelClass}>Age</label>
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
                  <label className={labelClass}>Gender</label>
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
                <label className={labelClass}>City</label>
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

                <select
                  value={clinicForm.time}
                  onChange={e =>
                    setClinicForm({
                      ...clinicForm,
                      time: e.target.value
                    })
                  }
                  className={inputClass}
                >
                  <option>Select Time</option>
                  <option>Morning (10AM - 1:30PM)</option>
                  <option>Evening (6PM - 8:30PM)</option>
                </select>

              </div>

              <textarea
                rows={3}
                placeholder="Concern"
                value={clinicForm.concern}
                onChange={e =>
                  setClinicForm({
                    ...clinicForm,
                    concern: e.target.value
                  })
                }
                className={inputClass}
              />

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold shadow-lg hover:scale-[1.02] transition"
              >
                <Send size={16} />
                Send via WhatsApp
              </button>

            </form>
          </div>

          {/* Video Card */}

          <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition p-8 border">

            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                <Video className="text-white" />
              </div>

              <div>
                <h3 className="text-xl font-bold">Video Consultation</h3>
                <p className="text-sm text-muted-foreground">
                  WhatsApp Video Consultation
                </p>
              </div>
            </div>

            <form onSubmit={submitVideo} className="space-y-5">

              <div className="grid grid-cols-2 gap-4">

                <input
                  placeholder="Full Name"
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

                <input
                  placeholder="WhatsApp No"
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

              <textarea
                rows={3}
                placeholder="Concern"
                value={videoForm.concern}
                onChange={e =>
                  setVideoForm({
                    ...videoForm,
                    concern: e.target.value
                  })
                }
                className={inputClass}
              />

              {/* Payment */}

              <div className="bg-indigo-50 p-4 rounded-xl border text-sm">

                <p className="font-semibold">Consultation Fee</p>
                <p className="text-indigo-600 font-bold">₹500</p>

                <p className="text-xs mt-2">
                  UPI: care@ybl | Phone: 82970222777
                </p>

                <select
                  value={videoForm.paymentStatus}
                  onChange={e =>
                    setVideoForm({
                      ...videoForm,
                      paymentStatus: e.target.value
                    })
                  }
                  className={`${inputClass} mt-3`}
                >
                  <option value="not_paid">Not Paid</option>
                  <option value="paid">Paid</option>
                </select>

                {videoForm.paymentStatus === "paid" && (
                  <input
                    placeholder="Transaction ID"
                    value={videoForm.transactionId}
                    onChange={e =>
                      setVideoForm({
                        ...videoForm,
                        transactionId: e.target.value
                      })
                    }
                    className={`${inputClass} mt-3`}
                  />
                )}

              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-lg hover:scale-[1.02] transition"
              >
                <Send size={16} />
                Send via WhatsApp
              </button>

            </form>
          </div>
        </div>

        {/* MAP */}

        <div className="mt-20 rounded-3xl overflow-hidden shadow-xl">
          <iframe
            src="https://www.google.com/maps?q=16.7537024,81.6826319&z=15&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            loading="lazy"
          />
        </div>

      </div>
    </section>
  );
};

export default ContactSection;