import { useState, useEffect, FormEvent } from "react";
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
  const [activeTab, setActiveTab] = useState<"clinic" | "video">("clinic");
  const [clinicForm, setClinicForm] = useState(initialForm);
  const [videoForm, setVideoForm] = useState(initialForm);

  const CLINIC_LOCATION = { lat: 16.7537024, lng: 81.6826319 };

  useEffect(() => {
    if (window.location.hash === "#video-consultation-form") {
      setActiveTab("video");
    }
    const handleOpenVideo = () => {
      setActiveTab("video");
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    };
    window.addEventListener("openVideoTab", handleOpenVideo);
    return () => window.removeEventListener("openVideoTab", handleOpenVideo);
  }, []);

  const handleTabSwitch = (tab: "clinic" | "video") => {
    setActiveTab(tab);
    setTimeout(() => {
      const id = tab === "clinic" ? "clinic-appointment-form" : "video-consultation-form";
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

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

Concern: ${f.concern}

Consultation Fee: ₹300
Payment Status: ${f.paymentStatus === "paid" ? "Paid" : "Not Paid"}
Transaction ID: ${f.transactionId || "N/A"}`;

    window.open(`https://wa.me/918297022777?text=${encodeURIComponent(msg)}`, "_blank");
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

    window.open(`https://wa.me/918297022777?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all";

  const labelClass = "block text-sm font-medium text-foreground mb-1.5";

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

        {/* Tab Buttons */}
        <div className="flex justify-center gap-3 mb-8">
          <button
            onClick={() => handleTabSwitch("clinic")}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-sm ${
              activeTab === "clinic"
                ? "gradient-primary text-primary-foreground shadow-lg"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            <Phone className="w-4 h-4" />
            Clinic Appointment
          </button>
          <button
            onClick={() => handleTabSwitch("video")}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-sm ${
              activeTab === "video"
                ? "gradient-primary text-primary-foreground shadow-lg"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            <Video className="w-4 h-4" />
            Video Consultation
          </button>
        </div>

        <div className="max-w-2xl mx-auto">

          {/* Clinic Appointment */}
          {activeTab === "clinic" && (
            <div id="clinic-appointment-form" className="glass-card p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Clinic Appointment</h3>
                  <p className="text-xs text-muted-foreground">Visit us at our hospital</p>
                </div>
              </div>

              <form onSubmit={submitClinic} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input
                      value={clinicForm.name}
                      onChange={e => setClinicForm({ ...clinicForm, name: e.target.value })}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone</label>
                    <input
                      value={clinicForm.phone}
                      onChange={e => setClinicForm({ ...clinicForm, phone: e.target.value })}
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
                      onChange={e => setClinicForm({ ...clinicForm, age: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Gender</label>
                    <select
                      value={clinicForm.gender}
                      onChange={e => setClinicForm({ ...clinicForm, gender: e.target.value })}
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
                    onChange={e => setClinicForm({ ...clinicForm, city: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Preferred Date</label>
                    <input
                      type="date"
                      value={clinicForm.date}
                      onChange={e => setClinicForm({ ...clinicForm, date: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Preferred Time</label>
                    <select
                      value={clinicForm.time}
                      onChange={e => setClinicForm({ ...clinicForm, time: e.target.value })}
                      className={inputClass}
                    >
                      <option value="">Select Time</option>
                      <option value="Morning (10:00 AM - 1:30 PM)">Morning (10:00 AM - 1:30 PM)</option>
                      <option value="Evening (6:00 PM - 8:00 PM)">Evening (6:00 PM - 8:00 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Concern</label>
                  <textarea
                    value={clinicForm.concern}
                    onChange={e => setClinicForm({ ...clinicForm, concern: e.target.value })}
                    className={inputClass}
                    rows={3}
                  />
                </div>

                {/* Payment Block - ₹300 */}
                <div className="p-4 rounded-xl bg-muted/50 space-y-3">
                  <p className="text-sm font-medium text-foreground">Consultation Fee: ₹300</p>
                  <p className="text-xs text-muted-foreground">📞 8297022777 | 💰 care@ybl</p>
                  <div>
                    <label className={labelClass}>Payment Status</label>
                    <select
                      value={clinicForm.paymentStatus}
                      onChange={e => setClinicForm({ ...clinicForm, paymentStatus: e.target.value })}
                      className={inputClass}
                    >
                      <option value="not_paid">Not Paid</option>
                      <option value="paid">Paid</option>
                    </select>
                  </div>
                  {clinicForm.paymentStatus === "paid" && (
                    <div>
                      <label className={labelClass}>Transaction ID</label>
                      <input
                        value={clinicForm.transactionId}
                        onChange={e => setClinicForm({ ...clinicForm, transactionId: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  )}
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
          )}

          {/* Video Consultation */}
          {activeTab === "video" && (
            <div id="video-consultation-form" className="glass-card p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                  <Video className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Video Consultation</h3>
                  <p className="text-xs text-muted-foreground">Fee: ₹500 • WhatsApp Video</p>
                </div>
              </div>

              <form onSubmit={submitVideo} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input
                      value={videoForm.name}
                      onChange={e => setVideoForm({ ...videoForm, name: e.target.value })}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label className={labelClass}>WhatsApp No.</label>
                    <input
                      value={videoForm.phone}
                      onChange={e => setVideoForm({ ...videoForm, phone: e.target.value })}
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Age</label>
                    <input
                      value={videoForm.age}
                      onChange={e => setVideoForm({ ...videoForm, age: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Gender</label>
                    <select
                      value={videoForm.gender}
                      onChange={e => setVideoForm({ ...videoForm, gender: e.target.value })}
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
                    value={videoForm.city}
                    onChange={e => setVideoForm({ ...videoForm, city: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Preferred Date</label>
                    <input
                      type="date"
                      value={videoForm.date}
                      onChange={e => setVideoForm({ ...videoForm, date: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Preferred Time</label>
                    <select
                      value={videoForm.time}
                      onChange={e => setVideoForm({ ...videoForm, time: e.target.value })}
                      className={inputClass}
                    >
                      <option value="">Select Time</option>
                      <option value="Morning (10:00 AM - 1:30 PM)">Morning (10:00 AM - 1:30 PM)</option>
                      <option value="Evening (6:00 PM - 8:00 PM)">Evening (6:00 PM - 8:00 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Concern</label>
                  <textarea
                    value={videoForm.concern}
                    onChange={e => setVideoForm({ ...videoForm, concern: e.target.value })}
                    className={inputClass}
                    rows={3}
                  />
                </div>

                <div className="p-4 rounded-xl bg-muted/50 space-y-3">
                  <p className="text-sm font-medium text-foreground">Payment: ₹500</p>
                  <p className="text-xs text-muted-foreground">📞 8297022777 | 💰 care@ybl</p>
                  <div>
                    <label className={labelClass}>Payment Status</label>
                    <select
                      value={videoForm.paymentStatus}
                      onChange={e => setVideoForm({ ...videoForm, paymentStatus: e.target.value })}
                      className={inputClass}
                    >
                      <option value="not_paid">Not Paid</option>
                      <option value="paid">Paid</option>
                    </select>
                  </div>
                  {videoForm.paymentStatus === "paid" && (
                    <div>
                      <label className={labelClass}>Transaction ID</label>
                      <input
                        value={videoForm.transactionId}
                        onChange={e => setVideoForm({ ...videoForm, transactionId: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  )}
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
          )}
        </div>

        {/* GOOGLE MAPS INTEGRATION - Care Charmalaya Tanuku */}
        <div className="max-w-5xl mx-auto mt-16">
          <div className="glass-card p-6 md:p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">🏥 Care Charmalaya Tanuku</h3>
                <p className="text-sm text-muted-foreground">Tanuku, West Godavari, Andhra Pradesh</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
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

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    📍 Care Charmalaya Tanuku
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Suryalayam Street, Opposite To Bhavya Scaning Center<br />
                    Tanuku, West Godavari, Andhra Pradesh
                  </p>
                  <p className="text-sm text-muted-foreground mb-3">
                    📞 Mobile: +91 8297022777 <br />
                    ☎ Landline: 08819 222777
                  </p>
                  <p className="text-xs text-muted-foreground">
                    🕒 Mon-Sat: 8:00 AM - 8:00 PM &nbsp; 🕒 Sunday: 10:30am - 1:30pm
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  
                    href={`https://www.google.com/maps/dir/?api=1&destination=16.7537024,81.6826319`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center gap-2 p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-200/50 hover:border-blue-300/70 hover:shadow-lg transition-all text-blue-700 hover:text-blue-800 font-medium h-14"
                  >
                    Get Directions
                  </a>
                  
                    href="https://wa.me/918297022777"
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
        {/* END GOOGLE MAPS INTEGRATION */}
      </div>
    </section>
  );
};

export default ContactSection;import { useState, useEffect, FormEvent } from "react";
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
  const [activeTab, setActiveTab] = useState<"clinic" | "video">("clinic");
  const [clinicForm, setClinicForm] = useState(initialForm);
  const [videoForm, setVideoForm] = useState(initialForm);

  const CLINIC_LOCATION = { lat: 16.7537024, lng: 81.6826319 };

  useEffect(() => {
    if (window.location.hash === "#video-consultation-form") {
      setActiveTab("video");
    }
    const handleOpenVideo = () => {
      setActiveTab("video");
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    };
    window.addEventListener("openVideoTab", handleOpenVideo);
    return () => window.removeEventListener("openVideoTab", handleOpenVideo);
  }, []);

  const handleTabSwitch = (tab: "clinic" | "video") => {
    setActiveTab(tab);
    setTimeout(() => {
      const id = tab === "clinic" ? "clinic-appointment-form" : "video-consultation-form";
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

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

Concern: ${f.concern}

Consultation Fee: ₹300
Payment Status: ${f.paymentStatus === "paid" ? "Paid" : "Not Paid"}
Transaction ID: ${f.transactionId || "N/A"}`;

    window.open(`https://wa.me/918297022777?text=${encodeURIComponent(msg)}`, "_blank");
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

    window.open(`https://wa.me/918297022777?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all";

  const labelClass = "block text-sm font-medium text-foreground mb-1.5";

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

        {/* Tab Buttons */}
        <div className="flex justify-center gap-3 mb-8">
          <button
            onClick={() => handleTabSwitch("clinic")}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-sm ${
              activeTab === "clinic"
                ? "gradient-primary text-primary-foreground shadow-lg"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            <Phone className="w-4 h-4" />
            Clinic Appointment
          </button>
          <button
            onClick={() => handleTabSwitch("video")}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-sm ${
              activeTab === "video"
                ? "gradient-primary text-primary-foreground shadow-lg"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            <Video className="w-4 h-4" />
            Video Consultation
          </button>
        </div>

        <div className="max-w-2xl mx-auto">

          {/* Clinic Appointment */}
          {activeTab === "clinic" && (
            <div id="clinic-appointment-form" className="glass-card p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Clinic Appointment</h3>
                  <p className="text-xs text-muted-foreground">Visit us at our hospital</p>
                </div>
              </div>

              <form onSubmit={submitClinic} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input
                      value={clinicForm.name}
                      onChange={e => setClinicForm({ ...clinicForm, name: e.target.value })}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone</label>
                    <input
                      value={clinicForm.phone}
                      onChange={e => setClinicForm({ ...clinicForm, phone: e.target.value })}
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
                      onChange={e => setClinicForm({ ...clinicForm, age: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Gender</label>
                    <select
                      value={clinicForm.gender}
                      onChange={e => setClinicForm({ ...clinicForm, gender: e.target.value })}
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
                    onChange={e => setClinicForm({ ...clinicForm, city: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Preferred Date</label>
                    <input
                      type="date"
                      value={clinicForm.date}
                      onChange={e => setClinicForm({ ...clinicForm, date: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Preferred Time</label>
                    <select
                      value={clinicForm.time}
                      onChange={e => setClinicForm({ ...clinicForm, time: e.target.value })}
                      className={inputClass}
                    >
                      <option value="">Select Time</option>
                      <option value="Morning (10:00 AM - 1:30 PM)">Morning (10:00 AM - 1:30 PM)</option>
                      <option value="Evening (6:00 PM - 8:00 PM)">Evening (6:00 PM - 8:00 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Concern</label>
                  <textarea
                    value={clinicForm.concern}
                    onChange={e => setClinicForm({ ...clinicForm, concern: e.target.value })}
                    className={inputClass}
                    rows={3}
                  />
                </div>

                {/* Payment Block - ₹300 */}
                <div className="p-4 rounded-xl bg-muted/50 space-y-3">
                  <p className="text-sm font-medium text-foreground">Consultation Fee: ₹300</p>
                  <p className="text-xs text-muted-foreground">📞 8297022777 | 💰 care@ybl</p>
                  <div>
                    <label className={labelClass}>Payment Status</label>
                    <select
                      value={clinicForm.paymentStatus}
                      onChange={e => setClinicForm({ ...clinicForm, paymentStatus: e.target.value })}
                      className={inputClass}
                    >
                      <option value="not_paid">Not Paid</option>
                      <option value="paid">Paid</option>
                    </select>
                  </div>
                  {clinicForm.paymentStatus === "paid" && (
                    <div>
                      <label className={labelClass}>Transaction ID</label>
                      <input
                        value={clinicForm.transactionId}
                        onChange={e => setClinicForm({ ...clinicForm, transactionId: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  )}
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
          )}

          {/* Video Consultation */}
          {activeTab === "video" && (
            <div id="video-consultation-form" className="glass-card p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                  <Video className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Video Consultation</h3>
                  <p className="text-xs text-muted-foreground">Fee: ₹500 • WhatsApp Video</p>
                </div>
              </div>

              <form onSubmit={submitVideo} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input
                      value={videoForm.name}
                      onChange={e => setVideoForm({ ...videoForm, name: e.target.value })}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label className={labelClass}>WhatsApp No.</label>
                    <input
                      value={videoForm.phone}
                      onChange={e => setVideoForm({ ...videoForm, phone: e.target.value })}
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Age</label>
                    <input
                      value={videoForm.age}
                      onChange={e => setVideoForm({ ...videoForm, age: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Gender</label>
                    <select
                      value={videoForm.gender}
                      onChange={e => setVideoForm({ ...videoForm, gender: e.target.value })}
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
                    value={videoForm.city}
                    onChange={e => setVideoForm({ ...videoForm, city: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Preferred Date</label>
                    <input
                      type="date"
                      value={videoForm.date}
                      onChange={e => setVideoForm({ ...videoForm, date: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Preferred Time</label>
                    <select
                      value={videoForm.time}
                      onChange={e => setVideoForm({ ...videoForm, time: e.target.value })}
                      className={inputClass}
                    >
                      <option value="">Select Time</option>
                      <option value="Morning (10:00 AM - 1:30 PM)">Morning (10:00 AM - 1:30 PM)</option>
                      <option value="Evening (6:00 PM - 8:00 PM)">Evening (6:00 PM - 8:00 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Concern</label>
                  <textarea
                    value={videoForm.concern}
                    onChange={e => setVideoForm({ ...videoForm, concern: e.target.value })}
                    className={inputClass}
                    rows={3}
                  />
                </div>

                <div className="p-4 rounded-xl bg-muted/50 space-y-3">
                  <p className="text-sm font-medium text-foreground">Payment: ₹500</p>
                  <p className="text-xs text-muted-foreground">📞 8297022777 | 💰 care@ybl</p>
                  <div>
                    <label className={labelClass}>Payment Status</label>
                    <select
                      value={videoForm.paymentStatus}
                      onChange={e => setVideoForm({ ...videoForm, paymentStatus: e.target.value })}
                      className={inputClass}
                    >
                      <option value="not_paid">Not Paid</option>
                      <option value="paid">Paid</option>
                    </select>
                  </div>
                  {videoForm.paymentStatus === "paid" && (
                    <div>
                      <label className={labelClass}>Transaction ID</label>
                      <input
                        value={videoForm.transactionId}
                        onChange={e => setVideoForm({ ...videoForm, transactionId: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  )}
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
          )}
        </div>

        {/* GOOGLE MAPS INTEGRATION - Care Charmalaya Tanuku */}
        <div className="max-w-5xl mx-auto mt-16">
          <div className="glass-card p-6 md:p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">🏥 Care Charmalaya Tanuku</h3>
                <p className="text-sm text-muted-foreground">Tanuku, West Godavari, Andhra Pradesh</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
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

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    📍 Care Charmalaya Tanuku
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Suryalayam Street, Opposite To Bhavya Scaning Center<br />
                    Tanuku, West Godavari, Andhra Pradesh
                  </p>
                  <p className="text-sm text-muted-foreground mb-3">
                    📞 Mobile: +91 8297022777 <br />
                    ☎ Landline: 08819 222777
                  </p>
                  <p className="text-xs text-muted-foreground">
                    🕒 Mon-Sat: 8:00 AM - 8:00 PM &nbsp; 🕒 Sunday: 10:30am - 1:30pm
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  
                    href={`https://www.google.com/maps/dir/?api=1&destination=16.7537024,81.6826319`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center gap-2 p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-200/50 hover:border-blue-300/70 hover:shadow-lg transition-all text-blue-700 hover:text-blue-800 font-medium h-14"
                  >
                    Get Directions
                  </a>
                  
                    href="https://wa.me/918297022777"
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
        {/* END GOOGLE MAPS INTEGRATION */}
      </div>
    </section>
  );
};

export default ContactSection;