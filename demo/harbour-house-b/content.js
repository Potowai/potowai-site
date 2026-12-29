/* ==========================================================================
   THE HARBOUR HOUSE CAFE — CONCEPT DEMO
   content.js — THE ONE FILE TO EDIT FOR BUSINESS CONTENT
   --------------------------------------------------------------------------
   Everything between the braces below is plain data. Change a value, save,
   refresh the page. No build step.

   QUICK GUIDE
   • Prices:        menu → sections → items → price  (number, or null for
                    "Ask at counter"). Use 22.5 for $22.50, 15 for $15.
   • New dish:      copy an existing { name, desc, price, tags } line and edit.
   • Variants:      add a `variants` array (e.g. Eggs Benedict) to list priced
                    options under one dish; each variant can carry its own tags.
   • Dietary tags:  "V" vegetarian · "VG" vegan · "VGA" vegan available ·
                    "GF" gluten-free · "GFA" gluten-free available · "KIDS".
                    They drive the filter chips AND the labels on each dish.
   • "favourite":   true adds the "Regulars' favourite" star badge.
   • Specials:      add or remove objects in the `specials` list.
   • Reviews:       add or remove objects in the `reviews` list.
   • Hours:         change the 24-hour times for the live open/closed pill,
                    plus the display labels used across the page.
   • Verification:  only put prices/facts here that the cafe has confirmed.
                    Beverages have no published prices and use null.
   ========================================================================== */

window.CONTENT = {
  /* ---- BUSINESS DETAILS ------------------------------------------------ */
  business: {
    name: "The Harbour House Cafe",
    shortName: "Harbour House",
    address: {
      line1: "11 The Esplanade",
      line2: "Whitianga 3510, Coromandel",
      short: "11 The Esplanade, Whitianga",
      full: "11 The Esplanade, Whitianga 3510, Coromandel, New Zealand",
    },
    phones: [
      // Official site lists 07 866 5637. Google/listings show an older number — owner to confirm which is current.
      { label: "Cafe", display: "07 866 5637", link: "tel:+6478665637" }
    ],
    // Mobile number on the official site reads 021 866 563 (one digit short) — intentionally not displayed.
    email: "harbourhousecafewhitianga@gmail.com",
    emailLink: "mailto:harbourhousecafewhitianga@gmail.com",
    seats: "80" // seats inside and out
  },

  /* ---- HOURS ----------------------------------------------------------- */
  /* The live status pill uses timeZone + open24/close24 (24-hour clock).
     Labels below are what visitors read on the page. */
  hours: {
    timeZone: "Pacific/Auckland",
    open24: "07:00",
    close24: "15:00",
    kitchenClose24: "14:30", // menu / kitchen closes before the cafe does

    openLabel: "7am",
    closeLabel: "3pm",
    kitchenLabel: "2:30pm",

    strip: "Open daily 7am – 3pm · Kitchen until 2:30pm", // top bar
    rangeLabel: "Mon – Sun", // hours table row
    openTime: "7:00am",
    closeTime: "3:00pm",
    kitchenTime: "2:30pm",
    holidayNote: "Public holidays may differ — check social media."
  },

  /* ---- LINKS ----------------------------------------------------------- */
  links: {
    website: "https://harbourhousecafe.co.nz",
    facebook: "https://www.facebook.com/harbourhousecafewhitianga/",
    instagram: "https://www.instagram.com/harbourhousecafe/",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=The%20Harbour%20House%20Cafe%2C%2011%20The%20Esplanade%2C%20Whitianga%203510%2C%20New%20Zealand",
    mapEmbed:
      "https://www.google.com/maps?q=The+Harbour+House+Cafe,+11+The+Esplanade,+Whitianga+3510,+New+Zealand&output=embed"
  },

  /* ---- RATINGS (checked 29 Dec 2026) ----------------------------------- */
  rating: {
    google: { score: "4.4", count: "564" },
    facebook: { score: "4.8", count: "77" }
  },

  /* ---- DIETARY KEY & MENU FILTER CHIPS --------------------------------- */
  /* `legend` controls the key printed under the menu. `filters` controls
     the buttons above the menu; `tags` lists the item tags each chip shows. */
  tagLabels: {
    GF: "Gluten free",
    GFA: "Gluten free available",
    V: "Vegetarian",
    VG: "Vegan",
    VGA: "Vegan available",
    KIDS: "Kids' menu"
  },
  legend: ["GF", "GFA", "V", "VG", "VGA"],
  filters: [
    { id: "all", label: "All" },
    { id: "vegetarian", label: "Vegetarian", tags: ["V", "VG", "VGA"] },
    { id: "vegan", label: "Vegan", tags: ["VG", "VGA"] },
    { id: "gluten-free", label: "Gluten-free", tags: ["GF", "GFA"] },
    { id: "kids", label: "Kids", tags: ["KIDS"] }
  ],

  /* ---- MENU ------------------------------------------------------------- */
  /* Full menu from the official site (checked 29 Dec 2026, NZ$).
     Beverage prices are not published on the official site — shown as
     "Ask at counter" until the cafe confirms them. */
  menu: [
    {
      id: "breakfast",
      title: "All-day breakfast",
      note: "Served all day until 2:30pm",
      items: [
        {
          name: "The Big Breakfast",
          desc: "Eggs, bacon, kransky, mushroom, beans, potato, tomato, sourdough",
          price: 26.5,
          tags: [],
          favourite: true
        },
        {
          name: "Eggs Benedict",
          desc: "On Turkish bread",
          variants: [
            { name: "Salmon", price: 24.5 },
            { name: "Bacon", price: 23.5 },
            { name: "Portobello mushroom", price: 23.5, tags: ["V"] }
          ],
          tags: ["V"],
          favourite: true
        },
        {
          name: "Brioche French Toast",
          desc: "Seasonal fruit, bacon, maple, whipped cream, gingerbread crumb",
          price: 24,
          tags: []
        },
        {
          name: "Toasted Muesli",
          desc: "Seasonal fruit, yoghurt, milk",
          price: 16,
          tags: ["V", "GF"]
        },
        {
          name: "Free-range Eggs Your Way",
          desc: "Five-grain toast, poached / scrambled / fried",
          price: 15,
          tags: ["V", "GFA"]
        },
        {
          name: "Bagel Bacon and Sunny Egg",
          desc: "Tomato, cream cheese, pesto, pickles, side salad",
          price: 23.5,
          tags: []
        },
        {
          name: "Bagel Salmon and Capers",
          desc: "Tomato, cream cheese, pesto, dukkah, side salad",
          price: 24.5,
          tags: []
        },
        {
          name: "Breakfast Burrito",
          desc: "House beans, scrambled eggs, chorizo, spinach, cheese. Vegan version: beans, potato, mushrooms, spinach, vegan cheese",
          price: 22.5,
          tags: ["VGA"]
        },
        {
          name: "Smashed Avocado",
          desc: "Two poached eggs, five-grain, feta, rocket, dukkah",
          price: 24,
          tags: ["V", "GFA"]
        },
        {
          name: "Creamy Mushrooms",
          desc: "Spinach, pine nuts, poached egg, sourdough",
          price: 22.5,
          tags: ["V", "GFA"],
          favourite: true
        },
        {
          name: "Homemade Beans on Toast",
          desc: "Baby spinach, fried egg, halloumi",
          price: 24,
          tags: ["V", "GFA"]
        },
        {
          name: "Vegan Beans on Toast",
          desc: "Baby spinach, vegan cheese, five-grain",
          price: 24,
          tags: ["VG", "GFA"]
        }
      ]
    },
    {
      id: "add-ons",
      title: "Add-ons",
      note: "",
      items: [
        { name: "Avocado", desc: "", price: 4, tags: [] },
        { name: "Salmon", desc: "", price: 8, tags: [] },
        { name: "Halloumi", desc: "", price: 7, tags: [] },
        { name: "Field Mushroom", desc: "", price: 5, tags: [] },
        { name: "Herb Roasted Tomatoes", desc: "", price: 5, tags: [] },
        { name: "Bacon", desc: "", price: 5, tags: [] },
        { name: "Double Bacon", desc: "", price: 8, tags: [] },
        { name: "Kransky", desc: "", price: 5, tags: [] },
        { name: "Egg", desc: "", price: 3, tags: [] },
        { name: "Beans", desc: "", price: 6, tags: [] }
      ]
    },
    {
      id: "lunch",
      title: "Lunch",
      note: "",
      items: [
        {
          name: "Salmon Open Sandwich",
          desc: "Pesto, cream cheese, capers, feta, greens, cherry tomatoes",
          price: 26.5,
          tags: ["GFA"]
        },
        {
          name: "Corn Fritter",
          desc: "Bacon, spinach, salsa, sweet chilli, sour cream, fried egg",
          price: 21.5,
          tags: ["GF"]
        },
        {
          name: "Crispy Potato and Bacon Salad",
          desc: "Parmesan, aioli, poached egg",
          price: 23,
          tags: ["GF"]
        },
        {
          name: "Prime Beef Nachos",
          desc: "Cheese, jalapeños, sour cream, sweet chilli",
          price: 23,
          tags: ["GF"]
        },
        {
          name: "Vegetarian Nachos",
          desc: "Beans, jalapeños, sweet chilli, sour cream, cheese",
          price: 23,
          tags: ["V", "VGA", "GF"]
        }
      ]
    },
    {
      id: "kids",
      title: "Kids",
      note: "All $13 unless noted",
      items: [
        {
          name: "Poached Egg Toast and Sausage",
          desc: "",
          price: 13,
          tags: ["KIDS"]
        },
        {
          name: "Chicken Nuggets and Chips",
          desc: "",
          price: 13,
          tags: ["KIDS"]
        },
        {
          name: "Hot Dog and Chips",
          desc: "",
          price: 13,
          tags: ["KIDS"]
        },
        {
          name: "Mac and Cheese",
          desc: "",
          price: 13,
          tags: ["V", "KIDS"]
        },
        {
          name: "Pikelets",
          desc: "Fruit, maple, whipped cream",
          price: 13,
          tags: ["V", "KIDS"]
        },
        {
          name: "Kids Sundae",
          desc: "Vanilla, chocolate sauce, marshmallows",
          price: 6.5,
          tags: ["V", "KIDS"]
        }
      ]
    },
    {
      id: "sides",
      title: "Sides",
      note: "",
      items: [
        {
          name: "Fries",
          desc: "Aioli / tomato sauce",
          price: 9,
          tags: ["V"]
        },
        {
          name: "Sauteed Potatoes",
          desc: "Aioli",
          price: 8,
          tags: []
        },
        {
          name: "Side Salad",
          desc: "Greens, cucumber, onion, vinaigrette",
          price: 8,
          tags: []
        },
        {
          name: "Sourdough Bagel",
          desc: "Cream cheese and jam",
          price: 12,
          tags: ["V"]
        }
      ]
    },
    {
      id: "beverages",
      title: "Beverages",
      note: "No prices published — ask at the counter",
      items: [
        {
          name: "Espresso drinks",
          desc: "All double shot · L’Affare coffee",
          price: null,
          tags: []
        },
        {
          name: "Teas",
          desc: "English Breakfast, Earl Grey, Peppermint, China Jasmine, Chamomile, Chai, Lemongrass and Ginger, Pomegranate, Peach, Sencha",
          price: null,
          tags: []
        },
        {
          name: "Smoothies",
          desc: "Spirulina · Berries and Orange · Banana",
          price: null,
          tags: []
        },
        {
          name: "Iced drinks",
          desc: "Iced Coffee, Iced Chocolate, Iced Mocha (blended, ice-cream) · Iced Latte, Iced Chai (over ice)",
          price: null,
          tags: []
        }
      ]
    }
  ],

  /* ---- SEASONAL SPECIALS (shown above the menu) ------------------------- */
  specials: [
    {
      label: "Seasonal special",
      name: "Whitebait fritters",
      desc: "Seasonal — ask if they are on today. Price at the counter.",
      favourite: true
    }
  ],

  /* ---- MORE REGULARS' FAVOURITES (no prices were published) ------------- */
  favouritesNote:
    "Mentioned in reviews — no prices published. Ask what is on today.",
  favourites: [
    "Big breakfast",
    "Eggs benedict",
    "Creamy mushrooms",
    "Moroccan chicken filo",
    "Sausage rolls",
    "Muffins",
    "Cinnamon buns",
    "Frittata",
    "Whitebait fritters (seasonal special)",
    "Carrot cake",
    "Feijoa macaroons",
    "Roast cauliflower soup",
    "Broccoli and blue cheese soup"
  ],

  /* ---- REVIEWS ---------------------------------------------------------- */
  /* Short excerpts from Google reviews and the cafe's website About page,
     checked 29 Dec 2026. Keep excerpts short and attributed; re-check
     wording before launch. */
  reviewsNote:
    "Short excerpts from Google reviews and the cafe’s website, checked 29 Dec 2026. Re-check before launch.",
  reviews: [
    {
      name: "Luke V",
      rating: 5,
      date: "Aug 2026",
      source: "Google",
      text: "Great gluten-free options, excellent food, generous portions, friendly staff and quick service."
    },
    {
      name: "Helga N",
      rating: 5,
      date: "Oct 2026",
      source: "Google",
      text: "Warm atmosphere, great view, good coffee and delicious food."
    },
    {
      name: "Kenny B",
      rating: 5,
      date: "Sep 2026",
      source: "Google",
      text: "The friendliest staff — nothing was too much trouble, and the food was fantastic."
    },
    {
      name: "Claire K",
      rating: 5,
      date: "Oct 2026",
      source: "Google",
      text: "Keto friendly, great atmosphere, friendly staff and lovely water views. The keto bliss ball was delicious."
    },
    {
      name: "Arthur C",
      rating: 5,
      date: "Apr 2026",
      source: "Google",
      text: "Friendliness was fantastic, recommendations were perfect, and we had a relaxed time with views from the large windows."
    },
    {
      name: "Gabi",
      rating: 5,
      date: "",
      source: "via cafe website",
      text: "Friendly staff, a beautiful view and awesome food — the avocado toast and vegetarian nachos stood out."
    },
    {
      name: "Isabella",
      rating: 5,
      date: "",
      source: "via cafe website",
      text: "A lovely spot for breakfast with friendly staff and sea views. Child friendly too, with a playground nearby and a kids menu."
    }
  ]
};
