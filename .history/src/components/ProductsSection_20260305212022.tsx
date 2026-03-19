import { useState } from "react";
import { BadgeCheck, MessageCircle, ShoppingCart, Plus, Minus, X, Send } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import p1 from "@/assets/products/product1.png";
import p2 from "@/assets/products/product2.png";
import p3 from "@/assets/products/product3.png";
import p4 from "@/assets/products/product4.png";
import p5 from "@/assets/products/product5.png";
import p6 from "@/assets/products/product6.png";
import p7 from "@/assets/products/product7.png";
import p8 from "@/assets/products/product8.png";
import p9 from "@/assets/products/product9.png";
import p10 from "@/assets/products/product10.png";
import p11 from "@/assets/products/product11.png";
import p12 from "@/assets/products/product12.png";
import p13 from "@/assets/products/product13.png";
import p14 from "@/assets/products/product14.png";
import p15 from "@/assets/products/product15.png";
import p16 from "@/assets/products/product16.png";
import p17 from "@/assets/products/product17.png";
import p18 from "@/assets/products/product18.png";
import p19 from "@/assets/products/product19.png";
import p20 from "@/assets/products/product20.png";
import p21 from "@/assets/products/product21.png";
import p22 from "@/assets/products/product22.png";
import p23 from "@/assets/products/product23.png";
import p24 from "@/assets/products/product24.png";



const products = [
  { id: 1, name: "Miloxir 5 Pro-F Solution ", price: 1050, img: p1, desc: "Topical treatment with Minoxidil and Finasteride to help reduce hair loss and promote regrowth." },
  { id: 2, name: "Minichek Ultra 5%", price: 1159, img: p2, desc: "Alcohol-free Minoxidil topical solution enriched with Redensyl, Procapil & Allantoin for effective hair regrowth support." },
  { id: 3, name: "Aquasoft FC Facial Cream", price: 320, img: p3, desc: "Deeply hydrating facial cream with Vitamin E that nourishes skin and enhances natural radiance." },
  { id: 4, name: "LogiHair Women Tablets", price: 383, img: p4, desc: " Nutritional supplement designed to support healthy hair growth and reduce hair fall in women." },
  { id: 5, name: "MySoft Lotion", price: 325, img: p5, desc: "Intensive moisturizing lotion enriched with shea butter, glycerine, and natural oils for soft, hydrated skin." },
  { id: 6, name: "Densyl-P Hair Growth Serum", price: 1400, img: p6, desc: "Advanced serum formulated to stimulate hair follicles and encourage thicker hair growth." },
  { id: 7, name: "MRHM I-Glow Face Wash", price: 286, img: p7, desc: "Skin brightening Face Wash designed to reduce hyperpigmentation and fade dark spots." },
  { id: 8, name: "Depimed Ultra Cream", price: 685, img: p8, desc: "Advanced depigmentation cream that helps reduce dark spots and improve skin tone." },
  { id: 9, name: "Brilante Max Serum", price: 639, img: p9, desc: " Multifunctional skin-brightening serum with niacinamide and alpha arbutin to reduce dark spots and enhance glow." },
  { id: 10, name: "Photosafe Gold SPF 50+", price: 960, img: p10, desc: "Lightweight water-gel sunscreen offering broad-spectrum UV and blue light protection." },
  { id: 11, name: "Melaglow Prime Lotion", price: 699, img: p11, desc: "Depigmenting lotion with azelaic acid that helps reduce dark spots and even skin tone." },
  { id: 12, name: "Tyrodin Face Serum", price: 890, img: p12, desc: "Spot-correcting face serum designed to promote a clear, radiant, and even-toned complexion." },
  { id: 13, name: "Melalumin Lip Lightener", price: 395, img: p13, desc: "Specialized lip treatment that helps lighten dark lips and restore natural lip tone." },
  { id: 14, name: "Elastoderm Cream", price: 561, img: p14, desc: "Advanced skin care cream formulated to reduce stretch marks and improve skin firmness." },
  { id: 15, name: "Keramate Hair Colouring Cream", price: 1550, img: p15, desc: "Ammonia-free hair coloring cream that delivers natural black color with minimal scalp damage." },
  { id: 16, name: "Trigaine Caffeine Shampoo", price: 444, img: p16, desc: "Hair care shampoo enriched with caffeine and biotin to strengthen hair and promote growth." },
  { id: 17, name: "Tar 18 Coal Tar Shampoo", price: 900, img: p17, desc: " Medicated shampoo that relieves dandruff, scalp itching, flaking, and irritation." },
  { id: 18, name: "Aloben Aloe Vera, Glycerin & Vitamin E Soap", price: 96, img: p18, desc: "Nourishing soap that cleanses gently while moisturizing and soothing the skin." },
  { id: 19, name: "Benzonix Benzoyl Peroxide Gel Wash ", price: 275, img: p19, desc: " Medicated acne treatment gel wash that helps clear pimples and control excess oil." },
  { id: 20, name: "Moiz Daily Moisturizing Cream", price: 250, img: p20, desc: "Deep hydration cream that nourishes skin and supports repair for a healthy glow." },
  { id: 21, name: "OATZ Radiance Sunscreen SPF 50 PA+++", price: 350, img: p21, desc: "Broad-spectrum sunscreen that protects skin from UV damage while maintaining moisture balance." },
  { id: 22, name: "Humeda Moisturizing Lotion", price: 1200, img: p22, desc: "Gentle moisturizing lotion designed to hydrate and protect sensitive skin." },
  { id: 23, name: "Noskurf Lotion", price: 1500, img: p23, desc: "Anti-dandruff scalp lotion that helps reduce flakes, itching, and scalp irritation." },
  { id: 24, name: "Dermaheal HSR Hair Growth Serum", price: 1800, img: p24, desc: "Advanced hair growth serum that stimulates follicles and promotes thicker, healthier hair." },
];

interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}

const ProductsSection = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "", pincode: "", paymentStatus: "not_paid", transactionId: "" });

  const addToCart = (product: typeof products[0]) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter(i => i.qty > 0));
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const submitOrder = () => {
    const productLines = cart.map(i => `${i.name} × ${i.qty} = ₹${i.price * i.qty}`).join("\n");
    const msg = `Hello CARE CHARMALAYA,\n\n🛒 NEW ORDER DETAILS FROM "CARE CHARMALAYA WEBSITE"\n\nName: ${form.name}\nPhone: ${form.phone}\nAddress: ${form.address}\nCity: ${form.city}\nPincode: ${form.pincode}\n\nProducts:\n${productLines}\n\nTotal: ₹${total}\n\nPayment Status: ${form.paymentStatus === "paid" ? "Paid ✅" : "Not Paid ❌"}\nTransaction ID: ${form.transactionId || "N/A"}`;
    window.open(`https://wa.me/918099655099?text=${encodeURIComponent(msg)}`, "_blank");
    setCart([]);
    setForm({ name: "", phone: "", address: "", city: "", pincode: "", paymentStatus: "not_paid", transactionId: "" });
    setShowCheckout(false);
  };

  const inputClass = "w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all";
  const labelClass = "block text-sm font-medium text-foreground mb-1.5";

  return (
    <section id="products" className="section-padding bg-section">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">Doctor Recommended</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">Curated Skincare Products</h2>
          <p className="mt-4 text-muted-foreground">Clinically tested and doctor-approved products for your skin & hair care needs.</p>
        </div>

        {cartCount > 0 && (
          <button
            onClick={() => setShowCheckout(true)}
            className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-full gradient-primary text-primary-foreground font-semibold shadow-2xl hover:shadow-xl transition-all animate-fade-in"
          >
            <ShoppingCart className="w-5 h-5" />
            Cart ({cartCount}) — ₹{total}
          </button>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map(p => {
            const inCart = cart.find(i => i.id === p.id);
            return (
              <div key={p.id} className="glass-card overflow-hidden hover-lift group">

                <div className="relative aspect-square bg-muted/30 p-6 flex items-center justify-center">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />

                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 border border-yellow-300 text-[10px] font-semibold rounded-full">
                    <BadgeCheck className="w-3 h-3" /> Recommended
                  </span>
                </div>

                <div className="p-4">
                  <h4 className="font-semibold text-sm text-foreground">{p.name}</h4>

                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2">
                    {p.desc}
                  </p>

                  <div className="flex items-center justify-between mt-3">
                    <span className="text-lg font-bold text-primary">₹{p.price}</span>

                    {inCart ? (
                      <div className="inline-flex items-center gap-1 rounded-lg border border-primary/20">
                        <button onClick={() => updateQty(p.id, -1)} className="p-1.5 hover:bg-primary/10 rounded-l-lg transition-colors">
                          <Minus className="w-3 h-3 text-primary" />
                        </button>

                        <span className="px-2 text-xs font-bold text-primary">
                          {inCart.qty}
                        </span>

                        <button onClick={() => updateQty(p.id, 1)} className="p-1.5 hover:bg-primary/10 rounded-r-lg transition-colors">
                          <Plus className="w-3 h-3 text-primary" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(p)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity"
                      >
                        <Plus className="w-3 h-3" /> Add
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Checkout Modal (UNCHANGED) */}
      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-primary" /> Checkout
            </DialogTitle>
            <DialogDescription>
              Review your order and fill in delivery details.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 my-2">
            {cart.map(item => (
              <div key={item.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                <div>
                  <p className="text-sm font-semibold text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">₹{item.price} × {item.qty} = ₹{item.price * item.qty}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center gap-1 rounded-lg border border-border">
                    <button onClick={() => updateQty(item.id, -1)} className="p-1 hover:bg-muted rounded-l-lg">
                      <Minus className="w-3 h-3" />
                    </button>

                    <span className="px-2 text-xs font-bold">{item.qty}</span>

                    <button onClick={() => updateQty(item.id, 1)} className="p-1 hover:bg-muted rounded-r-lg">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button onClick={() => updateQty(item.id, -item.qty)} className="p-1 text-destructive hover:bg-destructive/10 rounded-lg">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}

            <div className="flex justify-between p-3 rounded-xl bg-primary/5 font-bold text-foreground">
              <span>Total</span>
              <span className="text-primary">₹{total}</span>
            </div>
          </div>

          <form onSubmit={e => { e.preventDefault(); submitOrder(); }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Full Name</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputClass} required />
              </div>

              <div>
                <label className={labelClass}>Phone</label>
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputClass} required />
              </div>
            </div>

            <div>
              <label className={labelClass}>Address</label>
              <textarea value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className={inputClass} rows={2} required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>City</label>
                <input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} className={inputClass} required />
              </div>

              <div>
                <label className={labelClass}>Pincode</label>
                <input value={form.pincode} onChange={e => setForm({ ...form, pincode: e.target.value })} className={inputClass} required />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-muted/50 space-y-3">
              <p className="text-sm font-bold text-foreground">Payment Details</p>
              <p className="text-xs text-muted-foreground">📞 8099655099 | 💰 carecharmalaya@ybl</p>
              {/* NEW NOTE ADDED */}
  <p className="text-xs text-yellow-600 font-medium">
    Note: Delivery charge based on your city.
  </p>

              <div>
                <label className={labelClass}>Payment Status</label>
                <select value={form.paymentStatus} onChange={e => setForm({ ...form, paymentStatus: e.target.value })} className={inputClass}>
                  <option value="not_paid">Not Paid</option>
                  <option value="paid">Paid</option>
                </select>
              </div>

              {form.paymentStatus === "paid" && (
                <div>
                  <label className={labelClass}>Transaction ID</label>
                  <input value={form.transactionId} onChange={e => setForm({ ...form, transactionId: e.target.value })} className={inputClass} required />
                </div>
              )}
            </div>

            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl gradient-primary text-primary-foreground font-semibold shadow-lg hover:shadow-xl transition-shadow">
              <Send className="w-4 h-4" /> Send Order via WhatsApp
            </button>

          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProductsSection;