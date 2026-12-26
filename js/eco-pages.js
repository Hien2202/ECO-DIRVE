window.EcoPages = function (c) {
  var R = window.React, h = R.createElement, money = c.formatVND;
  var card = "bg-white rounded-3xl border border-[#E4ECE6] p-5 shadow-sm";
  var field = "w-full px-3.5 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-xs";
  var grid3 = "grid grid-cols-1 md:grid-cols-3 gap-5";
  function btn(label, onClick, soft) {
    return h("button", { key: label, onClick: onClick, className: "px-4 py-2 rounded-full text-xs font-bold transition " + (soft ? "bg-[#EBF3EC] text-[#173228] hover:bg-[#DCECE0]" : "bg-[#173228] text-white hover:bg-[#529E4B]") }, label);
  }
  function tabs(list, cur, set) {
    return h("div", { className: "flex flex-wrap gap-2" }, list.map(function (t) {
      return h("button", { key: t, onClick: function () { set(t[0]); }, className: "px-4 py-2 rounded-full text-xs font-bold border " + (cur === t[0] ? "bg-[#173228] text-white border-[#173228]" : "bg-white text-slate-600 border-[#DCE8DF]") }, t[1]);
    }));
  }
  function page(eyebrow, title, ...kids) {
    return h("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6" },
      h("div", null, h("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "— " + eyebrow), h("h1", { className: "text-3xl sm:text-4xl font-extrabold text-[#173228] mt-1" }, title)), ...kids);
  }
  var empty = (t) => h("p", { className: card + " text-sm text-slate-500 text-center" }, t);
  var line = (cls, ...t) => h("p", { className: cls }, ...t);

  if (c.page === "book") {
    var s = c.searchForm, f = c.filters;
    var sel = c.filteredTrips.find((t) => t.id === c.selected.id) || c.filteredTrips[0];
    var set = (k, v) => c.setSearchForm({ ...s, [k]: v });
    return page("Book a Ride", "Find the right shared ride",
      h("div", { className: card + " grid grid-cols-1 sm:grid-cols-3 gap-3" },
        [["origin", "From"], ["destination", "To"]].map(([k, l]) => h("input", { key: k, list: "eco-pl", placeholder: l, value: s[k], onChange: (e) => set(k, e.target.value), className: field })),
        h("select", { value: s.seats, onChange: (e) => set("seats", Number(e.target.value)), className: field }, [1, 2, 3].map((n) => h("option", { key: n, value: n }, n + (n > 1 ? " seats" : " seat")))),
        h("datalist", { id: "eco-pl" }, c.locations.map((l) => h("option", { key: l, value: l })))),
      window.EcoRideWith({ value: f.partnerGender, onChange: (v) => c.setFilters({ ...f, partnerGender: v, riderGender: v }) }),
      h("div", { className: "flex flex-wrap gap-4 text-xs font-semibold text-slate-600" },
        [["verifiedOnly", "Verified drivers"], ["instantOnly", "Instant Book"], ["sameGender", "Same-gender matching"], ["minRating", "4.8★ and up"]].map(([k, l]) => h("label", { key: k, className: "flex items-center gap-1.5" },
          h("input", { type: "checkbox", checked: !!f[k], onChange: (e) => c.setFilters({ ...f, [k]: k === "minRating" ? (e.target.checked ? 4.8 : 0) : e.target.checked }) }), l))),
      h("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" },
        h("div", { className: "lg:col-span-7 space-y-4" }, c.filteredTrips.length ? c.filteredTrips.map((t) =>
          h("div", { key: t.id, className: card + " space-y-2" + (sel.id === t.id ? " ring-2 ring-[#529E4B]" : "") },
            h("div", { className: "flex justify-between gap-3" },
              line("font-bold text-sm", t.date + " • " + t.time + " → " + t.eta + (t.isPeakHour ? " • Peak x1.2" : "")),
              h("p", { className: "text-right" }, h("span", { className: "block font-extrabold text-[#529E4B]" }, money(t.poolPrice)), h("span", { className: "text-[11px] line-through text-slate-400" }, money(t.privatePrice)))),
            line("text-xs font-semibold", t.origin + " → " + t.destination),
            line("text-xs text-slate-500", [t.driver.name + " " + t.driver.rating + "★" + " (" + t.driver.gender + ")", t.driver.carModel, t.seatsLeft + " seats left", t.luggageLimit, t.bookingMode].join(" • ")),
            h("div", { className: "flex gap-2" }, btn("Reserve seat", () => { c.setCheckoutSeats(s.seats); c.setCheckoutTrip(t); }), btn("View route", () => c.setSelected(t), true))))
          : empty("No rides match. Remove some filters or change your pickup or destination.")),
        h("div", { className: "lg:col-span-5 lg:sticky lg:top-24" }, sel ? h(c.Map, { trip: sel }) : null)));
  }

  if (c.page === "my-trips") {
    var list = c.bookings.filter((b) => b.status === c.tripTab);
    return page("My Trips", "Manage your bookings",
      tabs([["Upcoming", "Upcoming"], ["Completed", "Completed"], ["Cancelled", "Cancelled"]], c.tripTab, c.setTripTab),
      list.length ? h("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4" }, list.map((b) =>
        h("div", { key: b.id, className: card + " space-y-2" },
          b.partnerPreference && line("text-xs font-semibold text-[#14532D]", "Ride with: " + b.partnerPreference),
          line("text-xs font-bold text-[#529E4B]", b.id + " • " + b.status),
          line("font-bold text-sm", b.origin + " → " + b.destination),
          line("text-xs text-slate-500", [b.date + " at " + b.time, b.driverName, b.plate, b.seats + " seats"].join(" • ")),
          line("text-xs", "Total " + money(b.totalPaid) + " (" + b.paymentMethod + ") • Saves " + b.co2SavedKg + " kg CO₂"),
          h("div", { className: "flex flex-wrap gap-2" }, b.status === "Upcoming" ? [
            btn("Track GPS", () => { c.setProgress(25); c.setLive(b); }),
            btn("Chat with driver", () => c.setChat(b), true),
            btn("Complete", () => c.review(b), true),
            btn("Cancel trip", () => c.setCancel(b), true)
          ] : b.status === "Completed" && !b.rated ? btn("Rate trip", () => c.review(b)) : null))))
        : empty("No trips in this tab yet."),
      btn("Book a new ride", () => c.navigate("book")));
  }

  if (c.page === "shop") {
    var cats = ["All", ...new Set(c.items.map((i) => i.category))];
    return page("Green commerce store", "Eco-Shop & Eco-Pass",
      h("div", { className: "flex flex-wrap items-center justify-between gap-3" },
        tabs([["products", "Products"], ["rewards", "My rewards (" + c.rewards.length + ")"]], c.sub, c.setSub),
        h("div", { className: "flex items-center gap-3 text-sm font-bold" }, "Eco-Points: " + c.points, btn("Cart (" + c.cartCount + ")", () => c.setCartOpen(true)))),
      c.sub === "products" ? h(R.Fragment, null,
        tabs(cats.map((x) => [x, x]), c.cat, c.setCat),
        h("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-4" }, c.items.filter((i) => c.cat === "All" || i.category === c.cat).map((i) =>
          h("div", { key: i.id, className: "bg-white rounded-3xl border border-[#E4ECE6] overflow-hidden shadow-sm flex flex-col justify-between" },
            h("div", null, h("img", { src: i.img, alt: i.name, className: "w-full h-40 object-cover" }),
              h("div", { className: "p-4" }, line("text-[10px] font-bold text-[#529E4B]", i.badge), h("h3", { className: "font-bold text-sm" }, i.name), line("text-xs text-slate-500 mt-1", i.desc))),
            h("div", { className: "px-4 pb-4 space-y-2" }, line("font-extrabold text-sm", money(i.priceVnd) + " or " + i.points + " pts"),
              h("div", { className: "flex gap-2" }, btn("+ Add to cart", () => c.add(i)), btn("Redeem points", () => c.redeem(i), true)))))))
        : h("div", { className: grid3 }, c.rewards.map((r) => h("div", { key: r.uid, className: card + " space-y-1" },
          line("font-bold text-sm", r.name), line("font-mono text-xs text-[#529E4B]", r.code), line("text-xs text-slate-500", (r.used ? "Used" : "Unused") + " • " + r.date)))));
  }

  if (c.page === "how") {
    var driver = c.howRole === "driver";
    var pic = function (id, alt, cls) {
      return h("img", { key: id + alt, src: "images/" + id + ".jpg", alt: alt, loading: "lazy", className: "w-full object-cover " + cls });
    };
    var heading = function (t) {
      return h("h2", { className: "text-2xl font-extrabold text-[#173228] pt-6" }, t);
    };
    var steps = driver
      ? [
          ["Sign up & get verified", "Chip-based national ID, driving licence, vehicle inspection and liability insurance.", "clean-car-interior"],
          ["Post a trip", "Choose your route, time, empty seats and shared price per seat.", "one-car-shared-seats"],
          ["Pick up & get paid", "Keep 80% of total shared fares; the platform fee is 20%.", "friends-sharing-ride"]
        ]
      : [
          ["Enter your route", "Choose pickup, destination and seats, then see the fixed fare.", "two-commuters"],
          ["Choose a ride & pay", "Filter drivers, apply a voucher and pay with MoMo, ZaloPay, VNPay or Visa.", "office-carpool"],
          ["Set off safely", "Track by GPS, chat with your driver and use the 24/7 SOS button. Pickup time is flexible within ±15 minutes.", "clean-car-interior"]
        ];
    var shots = [
      ["coastal-route-vung-tau", "HCMC → Vung Tau weekends"],
      ["road-to-da-lat", "The green road to Da Lat"],
      ["ev-charging-station", "Smart EV charging"],
      ["wind-power", "Heading toward net zero"]
    ];
    var checks = [
      ["ID & licence", "We check the chip-based national ID and a valid driving licence."],
      ["Inspection & insurance", "Vehicle inspection validity and passenger insurance are checked."],
      ["Green service standard", "Drivers commit to punctuality, no smoking and a clean car."],
      ["GPS & 24/7 SOS", "Real-time route tracking and a rapid-response hotline."]
    ];
    var policy = [
      ["Information we collect", ["Account details: name, phone number and email.", "Trip details: pickup, destination, time and number of seats.", "GPS location while a trip is active.", "Drivers only: national ID, driving licence, vehicle inspection and insurance documents.", "Payment method and transaction status. Card and e-wallet credentials are handled by the payment provider."]],
      ["How we use your information", ["To match rides, calculate fares and process payments.", "To verify drivers and keep trips safe, including SOS support.", "To answer support requests and calculate Eco-Points and CO₂ savings."]],
      ["Who can see it", ["Your matched driver or passenger sees your first name, pickup point and trip details.", "Payment providers (MoMo, ZaloPay, VNPay, Visa) receive what is needed to complete a payment.", "Authorities receive data only when the law requires it. We do not sell personal data."]],
      ["Storage and protection", ["Data is sent over encrypted connections and access is limited to people who need it.", "We keep data only as long as needed for the purposes above or as required by law."]],
      ["Your rights", ["Vietnam's Personal Data Protection Law (No. 91/2025/QH15, effective 1 January 2026) gives you rights over your data.", "You can ask to be informed, view and correct your data, delete it or restrict its use.", "You can withdraw consent, object to processing and file a complaint."]],
      ["Consent, location and contact", ["Marketing messages are sent only with your consent.", "You can turn off location in your device settings, but live tracking and SOS location will not work.", "For privacy requests, contact us through 24/7 Support."]]
    ];
    return page("How It Works", "Three steps. One shared direction.",
      h("div", { className: "relative rounded-3xl overflow-hidden" },
        pic("one-car-shared-seats", "Sharing a car for a cleaner city commute", "h-64 sm:h-80"),
        h("div", { className: "absolute inset-0 bg-gradient-to-t from-[#173228]/90 via-[#173228]/30 to-transparent flex flex-col justify-end p-6" },
          line("text-white text-xl sm:text-2xl font-extrabold", "One car, more shared seats"),
          line("text-white text-sm mt-1", "From Thu Duc to the city centre and beyond: ride together, travel greener."))),
      tabs([["passenger", "Passenger"], ["driver", "Driver"]], c.howRole, c.setHowRole),
      h("div", { className: grid3 }, steps.map(function (x, i) {
        return h("div", { key: x[0], className: "bg-white rounded-3xl border border-[#E4ECE6] overflow-hidden shadow-sm" },
          pic(x[2], x[0], "h-48"),
          h("div", { className: "p-5" },
            h("span", { className: "text-4xl font-extrabold text-[#14532D]" }, "0" + (i + 1)),
            h("h3", { className: "font-bold text-lg mt-2 text-[#173228]" }, x[0]),
            line("text-sm text-slate-600 mt-2 leading-relaxed", x[1])));
      })),
      line("bg-amber-50 border border-amber-200 rounded-3xl p-5 text-xs text-amber-900", "Peak hours (07:00–08:30, 17:00–19:00) add a x1.2 surcharge. Cancel more than 2 hours ahead for a full refund; late cancellations (under 30 minutes) pay 20,000 VND."),
      btn(driver ? "Post a trip now" : "Book a ride now", function () { c.navigate(driver ? "driver" : "book"); }),
      heading("On the road"),
      h("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4" }, shots.map(function (s) {
        return h("figure", { key: s[0] },
          pic(s[0], s[1], "h-44 rounded-3xl"),
          h("figcaption", { className: "text-xs font-bold text-[#173228] mt-2" }, s[1]));
      })),
      heading("Safety at every step"),
      h("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" }, checks.map(function (x) {
        return h("div", { key: x[0], className: card },
          h("h3", { className: "font-bold text-sm text-[#14532D]" }, "✓ " + x[0]),
          line("text-xs text-slate-600 mt-2 leading-relaxed", x[1]));
      })),
      heading("Privacy Policy"),
      line("text-sm text-slate-600 leading-relaxed", "Last updated: 25 December 2026. ECO-DRIVE is a student demo for an E-Commerce course; this policy describes how the service is designed to handle personal data. Please do not enter real personal or payment information."),
      h("div", { className: "space-y-3" }, policy.map(function (p, i) {
        return h("details", { key: p[0], className: card, open: i === 0 },
          h("summary", { className: "cursor-pointer font-bold text-sm text-[#173228]" }, (i + 1) + ". " + p[0]),
          h("ul", { className: "list-disc pl-5 mt-3 space-y-1 text-sm text-slate-600 leading-relaxed" }, p[1].map(function (t) {
            return h("li", { key: t }, t);
          })));
      })));
  }
  return false;
};
window.EcoRideWith = function (p) {
  var h = window.React.createElement;
  var current = p.value || "Both";
  if (p.driverGender && current !== "Both" && current !== p.driverGender) current = "Both";
  return h("div", { className: "flex flex-wrap items-center gap-2" },
    h("span", { className: "text-xs font-bold text-[#173228]" }, "Ride with:"),
    ["Male", "Female", "Both"].map(function (g) {
      var off = !!p.driverGender && g !== "Both" && g !== p.driverGender;
      return h("button", {
        key: g,
        type: "button",
        disabled: off,
        "aria-pressed": current === g,
        onClick: function () { p.onChange(g); },
        className: "px-4 py-2 rounded-xl border text-xs font-bold disabled:opacity-40 " + (current === g ? "bg-[#EBF3EC] border-[#529E4B] text-[#14532D]" : "bg-white border-[#DCE8DF] text-slate-600")
      }, g);
    }));
};
