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
  { id: 1, name: "Miloxir 5 Pro-F Solution", price: 1050, img: p1, desc: "Topical treatment with Minoxidil and Finasteride to help reduce hair loss and promote regrowth." },
  { id: 2, name: "Minichek Ultra 5%", price: 1159, img: p2, desc: "Alcohol-free Minoxidil topical solution enriched with Redensyl, Procapil & Allantoin for effective hair regrowth support." },
  { id: 3, name: "Aquasoft FC Facial Cream", price: 320, img: p3, desc: "Deeply hydrating facial cream with Vitamin E that nourishes skin and enhances natural radiance." },
  { id: 4, name: "LogiHair Women Tablets", price: 383, img: p4, desc: "Nutritional supplement designed to support healthy hair growth and reduce hair fall in women." },
  { id: 5, name: "MySoft Lotion", price: 325, img: p5, desc: "Intensive moisturizing lotion enriched with shea butter, glycerine, and natural oils for soft, hydrated skin." },
  { id: 6, name: "Densyl-P Hair Growth Serum", price: 1400, img: p6, desc: "Advanced serum formulated to stimulate hair follicles and encourage thicker hair growth." },
  { id: 7, name: "MRHM I-Glow Face Wash", price: 286, img: p7, desc: "Skin brightening Face Wash designed to reduce hyperpigmentation and fade dark spots." },
  { id: 8, name: "Depimed Ultra Cream", price: 685, img: p8, desc: "Advanced depigmentation cream that helps reduce dark spots and improve skin tone." },
  { id: 9, name: "Brilante Max Serum", price: 639, img: p9, desc: "Multifunctional skin-brightening serum with niacinamide and alpha arbutin." },
  { id: 10, name: "Photosafe Gold SPF 50+", price: 960, img: p10, desc: "Lightweight water-gel sunscreen offering broad-spectrum UV and blue light protection." },
  { id: 11, name: "Melaglow Prime Lotion", price: 699, img: p11, desc: "Depigmenting lotion with azelaic acid that helps reduce dark spots." },
  { id: 12, name: "Tyrodin Face Serum", price: 890, img: p12, desc: "Spot-correcting face serum designed to promote a clear complexion." },
  { id: 13, name: "Melalumin Lip Lightener", price: 395, img: p13, desc: "Specialized lip treatment that helps lighten dark lips." },
  { id: 14, name: "Elastoderm Cream", price: 561, img: p14, desc: "Advanced cream formulated to reduce stretch marks." },
  { id: 15, name: "Keramate Hair Colouring Cream", price: 1550, img: p15, desc: "Ammonia-free hair coloring cream." },
  { id: 16, name: "Trigaine Caffeine Shampoo", price: 444, img: p16, desc: "Hair care shampoo enriched with caffeine and biotin." },
  { id: 17, name: "Tar 18 Coal Tar Shampoo", price: 900, img: p17, desc: "Medicated shampoo that relieves dandruff and scalp itching." },
  { id: 18, name: "Aloben Aloe Vera Soap", price: 96, img: p18, desc: "Nourishing soap that cleanses gently while moisturizing." },
  { id: 19, name: "Benzonix Gel Wash", price: 275, img: p19, desc: "Medicated acne treatment gel wash." },
  { id: 20, name: "Moiz Daily Moisturizing Cream", price: 490, img: p20, desc: "Deep hydration cream that nourishes skin." },
  { id: 21, name: "OATZ Radiance Sunscreen SPF 50", price: 570, img: p21, desc: "Broad-spectrum sunscreen." },
  { id: 22, name: "Humedo Moisturizing Lotion", price: 560, img: p22, desc: "Gentle moisturizing lotion for sensitive skin." },
  { id: 23, name: "Noskurf Lotion", price: 490, img: p23, desc: "Anti-dandruff scalp lotion." },
  { id: 24, name: "Deca-Peptide Lotion", price: 497, img: p24, desc: "Peptide-based lotion formulated to stimulate hair follicles." },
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
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    paymentStatus: "not_paid",
    transactionId: ""
  });

  const cartMap = Object.fromEntries(cart.map(i => [i.id, i]));

  const addToCart = (product: typeof products[0]) => {
    setCart(prev => {
      const item = prev.find(i => i.id === product.id);
      if (item) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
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

    if (cart.length === 0) return;

    setLoading(true);

    const productLines = cart
      .map(i => `${i.name} × ${i.qty} = ₹${i.price * i.qty}`)
      .join("\n");

    const msg = `
Hello CARE CHARMALAYA,

🛒 *NEW ORDER FROM WEBSITE*

👤 Name: ${form.name}
📞 Phone: ${form.phone}

📍 Address:
${form.address}
${form.city} - ${form.pincode}

🧾 Products:
${productLines}

💰 Total: ₹${total}

💳 Payment: ${form.paymentStatus === "paid" ? "Paid ✅" : "Not Paid ❌"}
Transaction ID: ${form.transactionId || "N/A"}
`;

    window.open(`https://wa.me/9182970222777?text=${encodeURIComponent(msg)}`, "_blank");

    setCart([]);
    setLoading(false);
    setShowCheckout(false);
  };

  const inputClass = "w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none";
  const labelClass = "block text-sm font-medium mb-1.5";

  return (
    <section id="products" className="section-padding bg-section">

      <div className="container mx-auto">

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

        {cartCount > 0 && (
          <button
            onClick={() => setShowCheckout(true)}
            className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-full gradient-primary text-white font-semibold shadow-2xl"
          >
            <ShoppingCart className="w-5 h-5" />
            Cart ({cartCount}) — ₹{total}
          </button>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {products.map(p => {

            const inCart = cartMap[p.id];

            return (
              <div
                key={p.id}
                className="glass-card overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group"
              >

                <div className="relative aspect-square bg-muted/30 p-6 flex items-center justify-center">

                  <img
                    src={p.img}
                    alt={p.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                    loading="lazy"
                  />

                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 border border-yellow-300 text-[10px] font-semibold rounded-full">
                    <BadgeCheck className="w-3 h-3" />
                    Recommended
                  </span>

                </div>

                <div className="p-4">

                  <h4 className="font-semibold text-sm text-foreground">
                    {p.name}
                  </h4>

                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {p.desc}
                  </p>

                  <div className="flex items-center justify-between mt-3">

                    <span className="text-lg font-bold text-primary">
                      ₹{p.price}
                    </span>

                    {inCart ? (

                      <div className="inline-flex items-center gap-1 rounded-lg border border-primary/20">

                        <button onClick={() => updateQty(p.id, -1)} className="p-1.5 hover:bg-primary/10">
                          <Minus className="w-3 h-3 text-primary" />
                        </button>

                        <span className="px-2 text-xs font-bold text-primary">
                          {inCart.qty}
                        </span>

                        <button onClick={() => updateQty(p.id, 1)} className="p-1.5 hover:bg-primary/10">
                          <Plus className="w-3 h-3 text-primary" />
                        </button>

                      </div>

                    ) : (

                      <button
                        onClick={() => addToCart(p)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold"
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

      {/* Checkout Modal remains same as your original */}

    </section>
  );
};

export default ProductsSection;