import { useState } from "react";
import {
  BadgeCheck,
  ShoppingCart,
  Plus,
  Minus,
  X,
  Send,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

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
  { id: 1, name: "Gentle Cleanser", price: 450, img: p1 },
  { id: 2, name: "Anti-Acne Gel", price: 550, img: p2 },
  { id: 3, name: "Premium Moisturizer", price: 650, img: p3 },
  { id: 4, name: "Vitamin C Serum", price: 850, img: p4 },
  { id: 5, name: "Brightening Cream", price: 750, img: p5 },
  { id: 6, name: "Sunscreen SPF 50", price: 500, img: p6 },
  { id: 7, name: "Barrier Repair Cream", price: 600, img: p7 },
  { id: 8, name: "Mild Face Wash", price: 350, img: p8 },
  { id: 9, name: "Hair Growth Serum", price: 950, img: p9 },
  { id: 10, name: "Anti-Dandruff Shampoo", price: 400, img: p10 },
  { id: 11, name: "Hair Tonic Spray", price: 700, img: p11 },
  { id: 12, name: "Hydrating Cream", price: 550, img: p12 },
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
    transactionId: "",
  });

  const addToCart = (product: typeof products[0]) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing)
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      return [
        ...prev,
        { id: product.id, name: product.name, price: product.price, qty: 1 },
      ];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const submitOrder = () => {
    if (!form.name || !form.phone || !form.address || !form.city || !form.pincode) {
      alert("Please fill all required fields.");
      return;
    }

    const productLines = cart
      .map((i) => `${i.name} × ${i.qty} = ₹${i.price * i.qty}`)
      .join("\n");

    const message = `
Hello CARE CHARMALAYA,

🛒 NEW ORDER FROM WEBSITE

Name: ${form.name}
Phone: ${form.phone}
Address: ${form.address}
City: ${form.city}
Pincode: ${form.pincode}

Products:
${productLines}

Subtotal: ₹${total}

NOTE: Delivery charge based on address.

Payment Status: ${form.paymentStatus === "paid" ? "Paid ✅" : "Not Paid ❌"}
Transaction ID: ${form.transactionId || "N/A"}
`;

    window.open(
      `https://wa.me/919440959692?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    setCart([]);
    setShowCheckout(false);
    setForm({
      name: "",
      phone: "",
      address: "",
      city: "",
      pincode: "",
      paymentStatus: "not_paid",
      transactionId: "",
    });
  };

  return (
    <section id="products" className="section-padding bg-section">
      <div className="container mx-auto">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">
            Doctor Recommended
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
            Curated Skincare Products
          </h2>
          <p className="mt-4 text-muted-foreground">
            Clinically tested and doctor-approved products for your skin & hair care needs.
          </p>
        </div>

        {/* Floating Cart */}
        {cartCount > 0 && (
          <button
            onClick={() => setShowCheckout(true)}
            className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-full gradient-primary text-primary-foreground font-semibold shadow-2xl"
          >
            <ShoppingCart className="w-5 h-5" />
            Cart ({cartCount}) — ₹{total}
          </button>
        )}

        {/* Products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => {
            const inCart = cart.find((i) => i.id === p.id);

            return (
              <div key={p.id} className="glass-card overflow-hidden">
                <div className="relative aspect-square bg-muted/30 p-4">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                    <BadgeCheck className="w-3 h-3" /> Recommended
                  </span>
                </div>

                <div className="p-4">
                  <h4 className="font-semibold text-sm text-foreground">
                    {p.name}
                  </h4>

                  <div className="flex items-center justify-between mt-3">
                    <span className="text-lg font-bold text-primary">
                      ₹{p.price}
                    </span>

                    {inCart ? (
                      <div className="inline-flex items-center gap-1 rounded-lg border border-primary/20">
                        <button onClick={() => updateQty(p.id, -1)} className="p-1">
                          <Minus className="w-3 h-3 text-primary" />
                        </button>
                        <span className="px-2 text-xs font-bold text-primary">
                          {inCart.qty}
                        </span>
                        <button onClick={() => updateQty(p.id, 1)} className="p-1">
                          <Plus className="w-3 h-3 text-primary" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(p)}
                        className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold"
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
            <DialogTitle>
              <ShoppingCart className="inline w-5 h-5 mr-2 text-primary" />
              Checkout
            </DialogTitle>
            <DialogDescription>
              Review your order and fill delivery details.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 my-3">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.name} × {item.qty}</span>
                <span>₹{item.price * item.qty}</span>
              </div>
            ))}
            <div className="border-t pt-2 font-bold flex justify-between">
              <span>Total</span>
              <span className="text-primary">₹{total}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              NOTE: Delivery charge based on your address.
            </p>
          </div>

          {/* Form */}
          <div className="space-y-3">
            <input placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
            <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
            <textarea placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="City" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
              <input placeholder="Pincode" value={form.pincode} onChange={e => setForm({ ...form, pincode: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
            </div>

            <button
              onClick={submitOrder}
              className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl font-semibold"
            >
              <Send className="w-4 h-4" />
              Send Order via WhatsApp
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProductsSection;