import { useState } from "react";
import { BadgeCheck, ShoppingCart, Plus, Minus, X, Send } from "lucide-react";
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
  { id: 1, name: "Gentle Cleanser", price: 450, img: p1, desc: "Mild daily cleanser that removes dirt and oil without drying the skin." },
  { id: 2, name: "Anti-Acne Gel", price: 550, img: p2, desc: "Targets acne causing bacteria and reduces inflammation." },
  { id: 3, name: "Premium Moisturizer", price: 650, img: p3, desc: "Deep hydration formula that restores skin barrier." },
  { id: 4, name: "Vitamin C Serum", price: 850, img: p4, desc: "Brightens dull skin and reduces pigmentation." },
  { id: 5, name: "Brightening Cream", price: 750, img: p5, desc: "Helps reduce dark spots and uneven skin tone." },
  { id: 6, name: "Sunscreen SPF 50", price: 500, img: p6, desc: "Broad spectrum protection against harmful UV rays." },
  { id: 7, name: "Barrier Repair Cream", price: 600, img: p7, desc: "Repairs damaged skin barrier and soothes irritation." },
  { id: 8, name: "Mild Face Wash", price: 350, img: p8, desc: "Gentle cleanser suitable for daily use." },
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

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    paymentStatus: "not_paid",
    transactionId: ""
  });

  const addToCart = (product: typeof products[0]) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev =>
      prev
        .map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i)
        .filter(i => i.qty > 0)
    );
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const submitOrder = () => {

    const productLines = cart
      .map(i => `${i.name} × ${i.qty} = ₹${i.price * i.qty}`)
      .join("\n");

    const msg = `Hello CARE CHARMALAYA,

🛒 NEW PRODUCT ORDER

Name: ${form.name}
Phone: ${form.phone}

Address:
${form.address}
${form.city} - ${form.pincode}

Products:
${productLines}

Total: ₹${total}

NOTE: Delivery charge based on address.

Payment Status: ${form.paymentStatus === "paid" ? "Paid ✅" : "Not Paid ❌"}
Transaction ID: ${form.transactionId || "N/A"}
`;

    window.open(`https://wa.me/919440959692?text=${encodeURIComponent(msg)}`, "_blank");

    setCart([]);
    setShowCheckout(false);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none";

  const labelClass = "block text-sm font-medium mb-1.5";

  return (
    <section id="products" className="py-24 bg-section">
      <div className="container mx-auto">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">
            Doctor Recommended
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">
            Curated Skincare Products
          </h2>
          <p className="mt-4 text-muted-foreground">
            Clinically tested dermatologist approved skincare products.
          </p>
        </div>

        {/* Floating Cart */}
        {cartCount > 0 && (
          <button
            onClick={() => setShowCheckout(true)}
            className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-semibold shadow-xl"
          >
            <ShoppingCart className="w-5 h-5" />
            Cart ({cartCount}) — ₹{total}
          </button>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {products.map(p => {
            const inCart = cart.find(i => i.id === p.id);

            return (
              <div key={p.id} className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden">

                <div className="relative p-6 bg-muted/20">

                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-40 object-contain"
                  />

                  {/* Yellow Recommended Badge */}
                  <span className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 border border-yellow-300 text-xs font-semibold">
                    <BadgeCheck className="w-3 h-3" />
                    Recommended
                  </span>

                </div>

                <div className="p-5">

                  <h4 className="font-semibold text-sm">{p.name}</h4>

                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {p.desc}
                  </p>

                  <p className="text-[11px] text-green-600 mt-1 font-medium">
                    ✔ Dermatologist Recommended
                  </p>

                  <div className="flex items-center justify-between mt-3">

                    <span className="text-lg font-bold text-primary">
                      ₹{p.price}
                    </span>

                    {inCart ? (
                      <div className="flex items-center gap-2 border rounded-full px-2 py-1">
                        <button onClick={() => updateQty(p.id, -1)}>
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-sm font-semibold">
                          {inCart.qty}
                        </span>
                        <button onClick={() => updateQty(p.id, 1)}>
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(p)}
                        className="px-4 py-2 rounded-full bg-primary text-white text-sm font-semibold"
                      >
                        Add
                      </button>
                    )}

                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Checkout Modal */}
      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">

          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-primary" />
              Checkout
            </DialogTitle>
            <DialogDescription>
              Fill delivery details to place order.
            </DialogDescription>
          </DialogHeader>

          {/* Cart Items */}
          <div className="space-y-3">

            {cart.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.name} × {item.qty}</span>
                <span>₹{item.price * item.qty}</span>
              </div>
            ))}

            <div className="border-t pt-3 flex justify-between font-bold">
              <span>Total</span>
              <span className="text-primary">₹{total}</span>
            </div>

            <p className="text-xs text-muted-foreground">
              NOTE: Delivery charge based on your address.
            </p>

          </div>

          {/* Form */}
          <form
            onSubmit={e => {
              e.preventDefault();
              submitOrder();
            }}
            className="space-y-4 mt-4"
          >

            <div>
              <label className={labelClass}>Name</label>
              <input className={inputClass} required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div>
              <label className={labelClass}>Phone</label>
              <input className={inputClass} required
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
              />
            </div>

            <div>
              <label className={labelClass}>Address</label>
              <textarea rows={2} className={inputClass} required
                value={form.address}
                onChange={e => setForm({ ...form, address: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input placeholder="City" className={inputClass}
                value={form.city}
                onChange={e => setForm({ ...form, city: e.target.value })}
              />
              <input placeholder="Pincode" className={inputClass}
                value={form.pincode}
                onChange={e => setForm({ ...form, pincode: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-white font-semibold"
            >
              <Send className="w-4 h-4" />
              Send Order via WhatsApp
            </button>

          </form>

        </DialogContent>
      </Dialog>

    </section>
  );
};

export default ProductsSection;