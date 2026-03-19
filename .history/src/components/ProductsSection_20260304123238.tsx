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

const products = [
  { id: 1, name: "Gentle Cleanser", price: 450, img: p1, desc: "Mild cleanser that removes dirt and excess oil without drying the skin." },
  { id: 2, name: "Anti-Acne Gel", price: 550, img: p2, desc: "Targets acne causing bacteria and reduces inflammation." },
  { id: 3, name: "Premium Moisturizer", price: 650, img: p3, desc: "Deep hydration formula that restores skin barrier." },
  { id: 4, name: "Vitamin C Serum", price: 850, img: p4, desc: "Brightens dull skin and reduces pigmentation." },
  { id: 5, name: "Brightening Cream", price: 750, img: p5, desc: "Helps reduce dark spots and uneven skin tone." },
  { id: 6, name: "Sunscreen SPF 50", price: 500, img: p6, desc: "Broad spectrum protection against harmful UV rays." },
  { id: 7, name: "Barrier Repair Cream", price: 600, img: p7, desc: "Repairs damaged skin barrier and soothes irritation." },
  { id: 8, name: "Mild Face Wash", price: 350, img: p8, desc: "Gentle face wash suitable for daily use." },
  { id: 9, name: "Hair Growth Serum", price: 950, img: p9, desc: "Stimulates hair follicles and supports hair growth." },
  { id: 10, name: "Anti-Dandruff Shampoo", price: 400, img: p10, desc: "Controls dandruff and relieves itchy scalp." },
  { id: 11, name: "Hair Tonic Spray", price: 700, img: p11, desc: "Strengthens hair roots and nourishes scalp." },
  { id: 12, name: "Hydrating Cream", price: 550, img: p12, desc: "Locks moisture and keeps skin hydrated all day." },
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

        {/* Products grid remains unchanged */}

      </div>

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

          <form onSubmit={e => { e.preventDefault(); submitOrder(); }} className="space-y-4">

            {/* form inputs unchanged */}

            <div className="p-4 rounded-xl bg-muted/50 space-y-3">
              <p className="text-sm font-bold text-foreground">Payment Details</p>

              <p className="text-xs text-muted-foreground">
                📞 8099655099 | 💰 carecharmalaya@ybl
              </p>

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