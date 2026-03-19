import { useState } from "react";
import { BadgeCheck, ShoppingCart, Plus, Minus, X, Send, Search, Eye } from "lucide-react";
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
  { id: 1, name: "Miloxir 5 Pro-F Solution", price: 1050, img: p1, category: "Hair", desc: "Topical treatment with Minoxidil and Finasteride to reduce hair loss." },
  { id: 2, name: "Minichek Ultra 5%", price: 1159, img: p2, category: "Hair", desc: "Alcohol-free Minoxidil solution enriched with Redensyl." },
  { id: 3, name: "Aquasoft FC Facial Cream", price: 320, img: p3, category: "Skin", desc: "Deep hydrating facial cream with Vitamin E." },
  { id: 4, name: "LogiHair Women Tablets", price: 383, img: p4, category: "Hair", desc: "Nutritional supplement for healthy hair growth." },
  { id: 5, name: "MySoft Lotion", price: 325, img: p5, category: "Skin", desc: "Moisturizing lotion for soft hydrated skin." },
  { id: 6, name: "Densyl-P Hair Growth Serum", price: 1400, img: p6, category: "Hair", desc: "Stimulates hair follicles for thicker hair growth." },
  { id: 7, name: "MRHM I-Glow Face Wash", price: 286, img: p7, category: "Skin", desc: "Face wash that reduces pigmentation." },
  { id: 8, name: "Depimed Ultra Cream", price: 685, img: p8, category: "Skin", desc: "Helps reduce dark spots and uneven tone." },
  { id: 9, name: "Brilante Max Serum", price: 639, img: p9, category: "Skin", desc: "Brightening serum with niacinamide." },
  { id: 10, name: "Photosafe Gold SPF 50+", price: 960, img: p10, category: "Sunscreen", desc: "Broad spectrum UV protection sunscreen." },
  { id: 11, name: "Melaglow Prime Lotion", price: 699, img: p11, category: "Skin", desc: "Depigmenting lotion for clear skin." },
  { id: 12, name: "Tyrodin Face Serum", price: 890, img: p12, category: "Skin", desc: "Spot correcting serum." },
  { id: 13, name: "Melalumin Lip Lightener", price: 395, img: p13, category: "Skin", desc: "Treatment for dark lips." },
  { id: 14, name: "Elastoderm Cream", price: 561, img: p14, category: "Skin", desc: "Helps reduce stretch marks." },
  { id: 15, name: "Keramate Hair Colouring Cream", price: 1550, img: p15, category: "Hair", desc: "Ammonia-free hair coloring cream." },
  { id: 16, name: "Trigaine Caffeine Shampoo", price: 444, img: p16, category: "Hair", desc: "Strengthens hair with caffeine." },
  { id: 17, name: "Tar 18 Coal Tar Shampoo", price: 900, img: p17, category: "Hair", desc: "Relieves dandruff and itching." },
  { id: 18, name: "Aloben Aloe Vera Soap", price: 96, img: p18, category: "Skin", desc: "Gentle moisturizing soap." },
  { id: 19, name: "Benzonix Gel Wash", price: 275, img: p19, category: "Skin", desc: "Acne treatment gel wash." },
  { id: 20, name: "Moiz Daily Moisturizing Cream", price: 490, img: p20, category: "Skin", desc: "Daily hydration cream." },
  { id: 21, name: "OATZ Radiance Sunscreen", price: 570, img: p21, category: "Sunscreen", desc: "SPF 50 sunscreen protection." },
  { id: 22, name: "Humedo Moisturizing Lotion", price: 560, img: p22, category: "Skin", desc: "Hydrates and protects skin." },
  { id: 23, name: "Noskurf Lotion", price: 490, img: p23, category: "Hair", desc: "Anti dandruff scalp lotion." },
  { id: 24, name: "Deca-Peptide Lotion", price: 497, img: p24, category: "Hair", desc: "Stimulates hair follicles." },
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
  const [quickView, setQuickView] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const addToCart = (product:any) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }];
    });
  };

  const updateQty = (id:number, delta:number) => {
    setCart(prev =>
      prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i)
      .filter(i => i.qty > 0)
    );
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const filteredProducts = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || p.category === category;
    return matchSearch && matchCategory;
  });

  const submitOrder = () => {
    const productLines = cart.map(i => `${i.name} × ${i.qty} = ₹${i.price * i.qty}`).join("\n");

    const msg = `Hello CARE CHARMALAYA,

🛒 NEW ORDER FROM WEBSITE

Products:
${productLines}

Total: ₹${total}`;

    window.open(`https://wa.me/9182970222777?text=${encodeURIComponent(msg)}`, "_blank");

    setCart([]);
    setShowCheckout(false);
  };

  return (
    <section id="products" className="section-padding bg-section">

      <div className="container mx-auto">

        {/* SEARCH */}
        <div className="max-w-md mx-auto mb-6 relative">
          <Search className="absolute left-3 top-3 w-4 h-4" />
          <input
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* CATEGORY */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {["All","Hair","Skin","Sunscreen"].map(cat => (
            <button
              key={cat}
              onClick={()=>setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                category===cat ? "bg-primary text-white" : "bg-muted"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* CART BUTTON */}
        {cartCount>0 && (
          <button
            onClick={()=>setShowCheckout(true)}
            className="fixed bottom-6 right-6 z-40 px-5 py-3 rounded-full bg-primary text-white shadow-xl"
          >
            <ShoppingCart className="inline w-4 h-4 mr-1"/>
            Cart ({cartCount}) — ₹{total}
          </button>
        )}

        {/* PRODUCTS */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {filteredProducts.map(p=>{

            const inCart = cart.find(i=>i.id===p.id);

            return(
              <div key={p.id} className="glass-card p-4">

                <div className="relative">
                  <img src={p.img} className="w-full h-40 object-contain"/>

                  <button
                    onClick={()=>setQuickView(p)}
                    className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow"
                  >
                    <Eye className="w-4 h-4"/>
                  </button>

                  <span className="absolute top-2 left-2 bg-yellow-100 text-yellow-700 text-[10px] px-2 py-1 rounded-full flex items-center gap-1">
                    <BadgeCheck className="w-3 h-3"/> Recommended
                  </span>
                </div>

                <h4 className="font-semibold text-sm mt-3">{p.name}</h4>

                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {p.desc}
                </p>

                <div className="flex justify-between items-center mt-2">

                  <span className="text-primary font-bold">₹{p.price}</span>

                  {inCart ? (
                    <div className="flex items-center gap-1 border rounded-lg">
                      <button onClick={()=>updateQty(p.id,-1)} className="p-1">
                        <Minus className="w-3 h-3"/>
                      </button>

                      <span className="px-2 text-xs">{inCart.qty}</span>

                      <button onClick={()=>updateQty(p.id,1)} className="p-1">
                        <Plus className="w-3 h-3"/>
                      </button>
                    </div>
                  ):(
                    <button
                      onClick={()=>addToCart(p)}
                      className="px-3 py-1 text-xs bg-primary text-white rounded-lg flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3"/> Add
                    </button>
                  )}

                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* QUICK VIEW */}
      <Dialog open={!!quickView} onOpenChange={()=>setQuickView(null)}>
        <DialogContent>
          {quickView && (
            <div className="space-y-4">
              <img src={quickView.img} className="w-full h-60 object-contain"/>
              <h3 className="text-xl font-bold">{quickView.name}</h3>
              <p className="text-muted-foreground text-sm">{quickView.desc}</p>

              <div className="flex justify-between items-center">
                <span className="text-primary text-xl font-bold">₹{quickView.price}</span>

                <button
                  onClick={()=>addToCart(quickView)}
                  className="px-4 py-2 bg-primary text-white rounded-lg flex items-center gap-2"
                >
                  <Plus className="w-4 h-4"/> Add to Cart
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* CHECKOUT MODAL */}
      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent className="max-w-lg">

          <DialogHeader>
            <DialogTitle>Checkout</DialogTitle>
            <DialogDescription>Review your order</DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {cart.map(item=>(
              <div key={item.id} className="flex justify-between p-3 bg-muted/40 rounded-lg">
                <span>{item.name} × {item.qty}</span>
                <span>₹{item.price * item.qty}</span>
              </div>
            ))}

            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span className="text-primary">₹{total}</span>
            </div>
          </div>

          <button
            onClick={submitOrder}
            className="w-full mt-4 px-6 py-3 bg-primary text-white rounded-xl flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4"/>
            Send Order via WhatsApp
          </button>

        </DialogContent>
      </Dialog>

    </section>
  );
};

export default ProductsSection;