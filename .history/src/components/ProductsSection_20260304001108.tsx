<Dialog open={showCheckout} onOpenChange={setShowCheckout}>
  <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
    <DialogHeader>
      <DialogTitle className="flex items-center gap-2">
        <ShoppingCart className="w-5 h-5 text-primary" />
        Checkout
      </DialogTitle>
      <DialogDescription>
        Fill your delivery details to place order.
      </DialogDescription>
    </DialogHeader>

    {/* CART ITEMS */}
    <div className="space-y-3 mt-4">
      {cart.map(item => (
        <div key={item.id} className="flex justify-between text-sm">
          <span>{item.name} × {item.qty}</span>
          <span className="font-semibold">
            ₹{item.price * item.qty}
          </span>
        </div>
      ))}

      <div className="border-t pt-3 flex justify-between font-bold">
        <span>Total</span>
        <span className="text-primary">₹{total}</span>
      </div>
    </div>

    {/* DELIVERY FORM */}
    <form
      className="space-y-4 mt-6"
      onSubmit={(e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const name = formData.get("name");
        const phone = formData.get("phone");
        const address = formData.get("address");

        const productLines = cart
          .map(i => `${i.name} × ${i.qty} = ₹${i.price * i.qty}`)
          .join("\n");

        const message = `
Hello CARE CHARMALAYA,

🛒 New Order:

Name: ${name}
Phone: ${phone}
Address: ${address}

Products:
${productLines}

Total: ₹${total}
        `;

        window.open(
          `https://wa.me/919440959692?text=${encodeURIComponent(message)}`,
          "_blank"
        );

        setCart([]);
        setShowCheckout(false);
      }}
    >
      <div>
        <label className="text-sm font-medium">Full Name</label>
        <input
          name="name"
          required
          className="w-full mt-1 px-4 py-2 rounded-lg border border-border"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Phone</label>
        <input
          name="phone"
          required
          className="w-full mt-1 px-4 py-2 rounded-lg border border-border"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Address</label>
        <textarea
          name="address"
          required
          rows={2}
          className="w-full mt-1 px-4 py-2 rounded-lg border border-border"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-primary text-white font-semibold hover:opacity-90 transition"
      >
        Send Order via WhatsApp
      </button>
    </form>
  </DialogContent>
</Dialog>