/* ==========================================================================
   THE HARBOUR HOUSE CAFE — CONCEPT DEMO CONTENT
   --------------------------------------------------------------------------
   This is the ONE file to edit for day-to-day changes: opening hours, phone
   numbers, menu items, prices, dietary tags, specials, reviews and page copy.
   index.html and app.js read everything below and render it into the page.

   HOW TO EDIT
   ------------
   1. Prices are plain numbers with no dollar sign: 15, 22.5, 8.
      Use null when a price is not yet confirmed — the page will show
      "Price to confirm" instead of a number. Never guess a price.
      Set `noPrice: true` on a section to hide per-item prices completely
      (used for the drinks list, whose prices are not published).
   2. Dietary tags use these exact keys (labels live in menu.dietary):
      'vegetarian', 'vegan', 'vegan-available', 'gluten-free',
      'gluten-free-available', 'kids'
      The "Gluten-free" chip shows both gluten-free and gluten-free-available
      dishes; the "Vegan" chip shows both vegan and vegan-available dishes.
      Only tag what the cafe has confirmed.
   3. Opening hours: edit `open` and `close` in 24-hour "HH:MM" form.
      Set a day's hours to null for closed. The live open/closed pill in the
      hero and the hours table are both generated from `hours.days`.
      `timeZone` keeps the status correct for Whitianga (Pacific/Auckland).
   4. Specials: add or remove items in `specials.items`. Set
      `specials.enabled: false` to hide the whole block.
   5. Reviews: add or remove items in `reviews.items`. Keep quotes short and
      attributed exactly as they appear on Google; website reviews are
      paraphrased and attributed "via cafe website".
   6. Copy for each section lives in its own object below. Text with line
      breaks is a list of paragraphs.
   7. Photos are loaded from the cafe's current website. Update the `imageSrc`
      / `imageAlt` fields (and the gallery `items`) to swap them.
   8. After saving, refresh index.html. There is no build step.

   NOTE: The <title>, meta description, Open Graph tags and Restaurant
   JSON-LD in index.html are static (for search engines). If the business
   name, address, phone, hours or rating change, update those there too.
   ========================================================================== */

window.HARBOUR_DATA = {

  /* Top ribbon on every page load. Required demo label. */
  demoNotice: 'Concept demo — not the official site. Menu and hours to confirm before launch.',

  /* ------------------------------------------------------------------------
     BUSINESS DETAILS — name, contact, links
     Phone: 07 866 5637 from the official site. Some Google/search listings
     show a different number; the owner must confirm which is current before
     launch (see README).
     Mobile on the official site looks one digit short — omitted.
     Email is from a Coromandel listing, not the official site — confirm.
     ------------------------------------------------------------------------ */
  business: {
    name: 'The Harbour House Cafe',
    shortName: 'The Harbour House',
    kind: 'Cafe · Whitianga',
    address: {
      line1: '11 The Esplanade',
      line2: 'Whitianga 3510',
      region: 'Coromandel, New Zealand'
    },
    phones: [
      { label: 'Call the cafe', display: '07 866 5637', href: 'tel:+6478665637' }
    ],
    email: 'harbourhousecafewhitianga@gmail.com',
    emailHref: 'mailto:harbourhousecafewhitianga@gmail.com',
    emailEnquiryHref: 'mailto:harbourhousecafewhitianga@gmail.com?subject=Function%20or%20catering%20enquiry',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=11+The+Esplanade%2C+Whitianga+3510%2C+New+Zealand',
    mapEmbedUrl: 'https://www.google.com/maps?q=11+The+Esplanade%2C+Whitianga+3510%2C+New+Zealand&z=15&output=embed',
    officialSite: { label: 'harbourhousecafe.co.nz', url: 'https://harbourhousecafe.co.nz/' },
    facebook: { label: 'Facebook', url: 'https://www.facebook.com/harbourhousecafewhitianga/' },
    instagram: { label: 'Instagram', url: 'https://www.instagram.com/harbourhousecafe/' },
    logoUrl: 'https://images.squarespace-cdn.com/content/v1/5e6024cc4107252eb7acf133/1583364595507-7R4IJA9H44G8DY0QYFWW/Harbour+House+Logo.png?format=750w',
    logoAlt: 'The Harbour House Cafe logo'
  },

  /* ------------------------------------------------------------------------
     OPENING HOURS — drives the live open/closed pill, info strip and
     the hours table in the Visit section. Use 24-hour "HH:MM" or null.
     ------------------------------------------------------------------------ */
  hours: {
    timeZone: 'Pacific/Auckland',
    days: [
      { key: 'Mon', name: 'Monday', open: '07:00', close: '15:00' },
      { key: 'Tue', name: 'Tuesday', open: '07:00', close: '15:00' },
      { key: 'Wed', name: 'Wednesday', open: '07:00', close: '15:00' },
      { key: 'Thu', name: 'Thursday', open: '07:00', close: '15:00' },
      { key: 'Fri', name: 'Friday', open: '07:00', close: '15:00' },
      { key: 'Sat', name: 'Saturday', open: '07:00', close: '15:00' },
      { key: 'Sun', name: 'Sunday', open: '07:00', close: '15:00' }
    ],
    kitchenClose: '14:30',
    infoLabels: {
      hours: 'Open daily',
      kitchen: 'Kitchen',
      address: 'Find us',
      phone: 'Call us'
    },
    notes: [
      'Kitchen and menu close at 2:30pm; the cafe stays open until 3pm (kitchen time from public listings).',
      'Public holidays may differ — check the cafe’s social media.',
      'Hours checked against the cafe website and Coromandel listings, 29 Dec 2026. Confirm before launch.'
    ]
  },

  /* ------------------------------------------------------------------------
     RATINGS — shown in the hero badge and the reviews summary card
     ------------------------------------------------------------------------ */
  rating: {
    value: 4.4,
    count: 564,
    source: 'Google',
    secondary: { value: 4.8, count: 77, source: 'Facebook' },
    checked: '29 Dec 2026'
  },

  /* ------------------------------------------------------------------------
     HERO — first screen
     ------------------------------------------------------------------------ */
  hero: {
    eyebrow: 'Whitianga · The Esplanade',
    titleLead: 'The ',
    titleEm: 'Harbour House',
    titleTail: ' Cafe',
    promise: 'Fresh all-day plates, house-made baking and epic coffee in a renovated villa on Whitianga Wharf.',
    callCta: 'Call',
    menuCta: 'See menu',
    directionsCta: 'Directions',
    imageSrc: 'https://images.squarespace-cdn.com/content/v1/5e6024cc4107252eb7acf133/1688009908762-WLYJ3F8BDTYRSO84DTPG/Harbour+House+Cafe+Pine+Trees.jpeg?format=1500w',
    imageAlt: 'Sunny timber deck with picnic tables and palm trees at The Harbour House Cafe, Whitianga.',
    imageCaption: 'The deck under the palms'
  },

  /* ------------------------------------------------------------------------
     STORY — 1947 radar station, villa, deck, wharf
     (Owner name intentionally omitted on the demo — confirm before adding.)
     ------------------------------------------------------------------------ */
  story: {
    eyebrow: 'Our place',
    title: 'A 1947 radar station, now a wharf-side villa',
    paragraphs: [
      'The building began as a wartime radar station and was moved to Whitianga from Opito Bay in 1947. Today it is a renovated villa at the heart of town, right beside Whitianga Wharf.',
      'The cafe looks out over the estuary, with a large deck for sunny days and a fire going in the cooler months. There is room for up to 80 guests inside and out, and children and dogs are both welcome.',
      'Food is made fresh on site every day, with seasonal micro greens and vegetables grown for the kitchen. Breakfast and seasonal lunch are served all day until 2:30pm. It is an easy walk from the Whitianga Ferry (Flaxmill Bay / Cooks Beach) and close to the pirate ship playground.'
    ],
    facts: [
      { value: '1947', label: 'Moved to Whitianga from Opito Bay' },
      { value: '80', label: 'Seats inside and out' },
      { value: 'Daily', label: 'Open 7am–3pm, kitchen until 2:30pm' }
    ],
    imageSrc: 'https://images.squarespace-cdn.com/content/v1/5e6024cc4107252eb7acf133/49eeb32f-99aa-48e9-ba1e-a5265d6166d1/Harbour+House+Cafe+Whitianga.jpg?format=1500w',
    imageAlt: 'The deck and Whitianga waterfront at sunset, with warm lights glowing under a pink and orange sky.',
    imageCaption: 'The deck at sunset'
  },

  /* ------------------------------------------------------------------------
     GALLERY — six-photo strip from the cafe's current website
     ------------------------------------------------------------------------ */
  gallery: {
    eyebrow: 'Gallery',
    title: 'From the kitchen & cabinet',
    items: [
      {
        src: 'https://images.squarespace-cdn.com/content/v1/5e6024cc4107252eb7acf133/1688009873036-003ON3LIL0S7B8365V1E/Harbour+House+Cafe+Cake.jpeg?format=1000w',
        alt: 'Chocolate cake topped with fresh strawberries and chocolate sauce on a white plate.',
        width: 1000,
        height: 1333
      },
      {
        src: 'https://images.squarespace-cdn.com/content/v1/5e6024cc4107252eb7acf133/1688009868784-E7EGHVGYEFPQUR1XKR9T/Harbour+House+Cafe+Donuts.jpeg?format=1000w',
        alt: 'Cream-filled doughnuts topped with fresh strawberries on a dark plate.',
        width: 1000,
        height: 1333
      },
      {
        src: 'https://images.squarespace-cdn.com/content/v1/5e6024cc4107252eb7acf133/1688009860271-ZJJZMN66CJ6R8LANXLGW/Harbour+House+Cafe+Bread.jpeg?format=1000w',
        alt: 'Freshly baked loaves of sourdough and seeded bread on a timber table.',
        width: 1000,
        height: 1333
      },
      {
        src: 'https://images.squarespace-cdn.com/content/v1/5e6024cc4107252eb7acf133/1688009862193-9CYCT0ULYPC6KAD53DYH/Harbour+House+Cafe+Beans.jpeg?format=1000w',
        alt: 'Poached egg on house beans with toast on a white plate.',
        width: 1000,
        height: 1501
      },
      {
        src: 'https://images.squarespace-cdn.com/content/v1/5e6024cc4107252eb7acf133/1688009882976-TJECZ8H2P16VW33F9CHP/Harbour+House+Cafe+Salad+2.jpeg?format=1000w',
        alt: 'Roasted vegetable salad with greens and herbs in a ceramic bowl.',
        width: 1000,
        height: 1333
      },
      {
        src: 'https://images.squarespace-cdn.com/content/v1/5e6024cc4107252eb7acf133/1688009885227-EOQ6I5GHEEHH6HR20EDO/Harbour+House+Cafe+Bowl.jpeg?format=1000w',
        alt: 'A colourful bowl of salmon, greens, edamame, radish and grains.',
        width: 1000,
        height: 1501
      }
    ]
  },

  /* ------------------------------------------------------------------------
     MENU — full menu from the cafe's official website (29 Dec 2026).
     Each item: { name, description, price (number or null), tags: [...],
                  favourite: true (optional) }
     To add a section, copy one below. To hide a section, add hidden: true.
     Set noPrice: true on a section to show items without a price column.
     ------------------------------------------------------------------------ */
  menu: {
    eyebrow: 'All-day menu',
    title: 'Breakfast & seasonal lunch',
    intro: 'All-day breakfast and lunch, served every day until 2:30pm. Prices in NZ dollars.',
    filtersLabel: 'Filter menu by dietary option',
    filters: [
      { key: 'all', label: 'All' },
      { key: 'vegetarian', label: 'Vegetarian' },
      { key: 'vegan', label: 'Vegan' },
      { key: 'gluten-free', label: 'Gluten-free' },
      { key: 'kids', label: 'Kids' }
    ],
    dietary: {
      'vegetarian': 'Vegetarian',
      'vegan': 'Vegan',
      'vegan-available': 'Vegan available',
      'gluten-free': 'Gluten-free',
      'gluten-free-available': 'GF available',
      'kids': 'Kids'
    },
    pricePrefix: '$',
    priceTbcText: 'Price to confirm',
    emptyText: 'No dishes match this filter. Choose “All” to see the full menu.',
    statusAllText: 'Showing all {count} items',
    statusFilterText: 'Showing {count} {filter} {itemWord}',
    statusItemSingular: 'item',
    statusItemPlural: 'items',
    filterNote: '“GF available” means a gluten-free option is available on request. “Vegan available” means a vegan version is available. Please tell staff about allergies and intolerances before ordering.',
    sampleNote: 'Full menu from the cafe’s official website, checked 29 Dec 2026. Prices in NZD. Confirm items and prices with the cafe before launch.',
    ordering: {
      title: 'Good to know',
      items: [
        'Order at the counter.',
        'Cabinet food is available.',
        'Tell staff about allergies or intolerances.',
        'Self-serve tap water is available.'
      ]
    },
    sections: [
      {
        id: 'breakfast',
        name: 'All-day breakfast',
        note: '',
        items: [
          {
            name: 'The Big Breakfast',
            description: 'Eggs, bacon, kransky, mushroom, beans, potato, tomato and sourdough.',
            price: 26.5,
            tags: [],
            favourite: true
          },
          {
            name: 'Eggs Benedict — Salmon',
            description: 'On Turkish bread.',
            price: 24.5,
            tags: [],
            favourite: true
          },
          {
            name: 'Eggs Benedict — Bacon',
            description: 'On Turkish bread.',
            price: 23.5,
            tags: [],
            favourite: true
          },
          {
            name: 'Eggs Benedict — Portobello Mushroom',
            description: 'On Turkish bread.',
            price: 23.5,
            tags: ['vegetarian'],
            favourite: true
          },
          {
            name: 'Brioche French Toast',
            description: 'Seasonal fruit, bacon, maple, whipped cream and gingerbread crumb.',
            price: 24,
            tags: []
          },
          {
            name: 'Toasted Muesli',
            description: 'Seasonal fruit, yoghurt and milk.',
            price: 16,
            tags: ['vegetarian', 'gluten-free']
          },
          {
            name: 'Free-range Eggs Your Way',
            description: 'Five-grain toast; poached, scrambled or fried.',
            price: 15,
            tags: ['vegetarian', 'gluten-free-available']
          },
          {
            name: 'Bagel Bacon and Sunny Egg',
            description: 'Tomato, cream cheese, pesto, pickles and side salad.',
            price: 23.5,
            tags: []
          },
          {
            name: 'Bagel Salmon and Capers',
            description: 'Tomato, cream cheese, pesto, dukkah and side salad.',
            price: 24.5,
            tags: []
          },
          {
            name: 'Breakfast Burrito',
            description: 'House beans, scrambled eggs, chorizo, spinach and cheese. Vegan version: beans, potato, mushrooms, spinach and vegan cheese.',
            price: 22.5,
            tags: ['vegan-available']
          },
          {
            name: 'Smashed Avocado',
            description: 'Two poached eggs, five-grain, feta, rocket and dukkah.',
            price: 24,
            tags: ['vegetarian', 'gluten-free-available']
          },
          {
            name: 'Creamy Mushrooms',
            description: 'Spinach, pine nuts, poached egg and sourdough.',
            price: 22.5,
            tags: ['vegetarian', 'gluten-free-available'],
            favourite: true
          },
          {
            name: 'Homemade Beans on Toast',
            description: 'Baby spinach, fried egg and halloumi.',
            price: 24,
            tags: ['vegetarian', 'gluten-free-available']
          },
          {
            name: 'Vegan Beans on Toast',
            description: 'Baby spinach, vegan cheese and five-grain.',
            price: 24,
            tags: ['vegan', 'gluten-free-available']
          }
        ]
      },
      {
        id: 'add-ons',
        name: 'Add-ons',
        note: 'Add to any breakfast dish.',
        items: [
          { name: 'Avocado', description: '', price: 4, tags: [] },
          { name: 'Salmon', description: '', price: 8, tags: [] },
          { name: 'Halloumi', description: '', price: 7, tags: [] },
          { name: 'Field Mushroom', description: '', price: 5, tags: [] },
          { name: 'Herb Roasted Tomatoes', description: '', price: 5, tags: [] },
          { name: 'Bacon', description: '', price: 5, tags: [] },
          { name: 'Double Bacon', description: '', price: 8, tags: [] },
          { name: 'Kransky', description: '', price: 5, tags: [] },
          { name: 'Egg', description: '', price: 3, tags: [] },
          { name: 'Beans', description: '', price: 6, tags: [] }
        ]
      },
      {
        id: 'lunch',
        name: 'Lunch',
        note: '',
        items: [
          {
            name: 'Salmon Open Sandwich',
            description: 'Pesto, cream cheese, capers, feta, greens and cherry tomatoes.',
            price: 26.5,
            tags: ['gluten-free-available']
          },
          {
            name: 'Corn Fritter',
            description: 'Bacon, spinach, salsa, sweet chilli, sour cream and fried egg.',
            price: 21.5,
            tags: ['gluten-free']
          },
          {
            name: 'Crispy Potato and Bacon Salad',
            description: 'Parmesan, aioli and poached egg.',
            price: 23,
            tags: ['gluten-free']
          },
          {
            name: 'Prime Beef Nachos',
            description: 'Cheese, jalapenos, sour cream and sweet chilli.',
            price: 23,
            tags: ['gluten-free']
          },
          {
            name: 'Vegetarian Nachos',
            description: 'Beans, jalapenos, sweet chilli, sour cream and cheese.',
            price: 23,
            tags: ['vegetarian', 'vegan-available', 'gluten-free']
          }
        ]
      },
      {
        id: 'kids',
        name: 'Kids',
        note: 'All $13 unless noted.',
        items: [
          { name: 'Poached Egg Toast and Sausage', description: '', price: 13, tags: ['kids'] },
          { name: 'Chicken Nuggets and Chips', description: '', price: 13, tags: ['kids'] },
          { name: 'Hot Dog and Chips', description: '', price: 13, tags: ['kids'] },
          { name: 'Mac and Cheese', description: '', price: 13, tags: ['kids', 'vegetarian'] },
          {
            name: 'Pikelets',
            description: 'Fruit, maple and whipped cream.',
            price: 13,
            tags: ['kids', 'vegetarian']
          },
          {
            name: 'Kids Sundae',
            description: 'Vanilla, chocolate sauce and marshmallows.',
            price: 6.5,
            tags: ['kids', 'vegetarian']
          }
        ]
      },
      {
        id: 'sides',
        name: 'Sides',
        note: '',
        items: [
          {
            name: 'Fries',
            description: 'Aioli or tomato sauce.',
            price: 9,
            tags: ['vegetarian']
          },
          {
            name: 'Sauteed Potatoes',
            description: 'Aioli.',
            price: 8,
            tags: ['vegetarian']
          },
          {
            name: 'Side Salad',
            description: 'Greens, cucumber, onion and vinaigrette.',
            price: 8,
            tags: []
          },
          {
            name: 'Sourdough Bagel',
            description: 'Cream cheese and jam.',
            price: 12,
            tags: ['vegetarian']
          }
        ]
      },
      {
        id: 'espresso',
        name: 'Espresso',
        note: 'No prices listed on the official site — ask at the counter.',
        noPrice: true,
        items: [
          {
            name: 'Espresso drinks',
            description: 'All double shot, L’Affare coffee.',
            price: null,
            tags: []
          }
        ]
      },
      {
        id: 'teas',
        name: 'Teas',
        note: '',
        noPrice: true,
        items: [
          {
            name: 'Teas',
            description: 'English Breakfast, Earl Grey, Peppermint, China Jasmine, Chamomile, Chai, Lemongrass and Ginger, Pomegranate, Peach, Sencha.',
            price: null,
            tags: []
          }
        ]
      },
      {
        id: 'smoothies',
        name: 'Smoothies',
        note: '',
        noPrice: true,
        items: [
          { name: 'Spirulina', description: '', price: null, tags: [] },
          { name: 'Berries and Orange', description: '', price: null, tags: [] },
          { name: 'Banana', description: '', price: null, tags: [] }
        ]
      },
      {
        id: 'iced',
        name: 'Iced drinks',
        note: '',
        noPrice: true,
        items: [
          { name: 'Iced Coffee', description: 'Blended with ice-cream.', price: null, tags: [] },
          { name: 'Iced Chocolate', description: 'Blended with ice-cream.', price: null, tags: [] },
          { name: 'Iced Mocha', description: 'Blended with ice-cream.', price: null, tags: [] },
          { name: 'Iced Latte', description: 'Over ice.', price: null, tags: [] },
          { name: 'Iced Chai', description: 'Over ice.', price: null, tags: [] }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------------
     SEASONAL SPECIALS — shown at the top of the menu. Only add what is
     confirmed. Price null shows the "ask at the counter" text.
     ------------------------------------------------------------------------ */
  specials: {
    enabled: true,
    eyebrow: 'Seasonal special',
    priceTbcText: 'Ask at counter',
    items: [
      {
        name: 'Whitebait fritters',
        description: 'A seasonal special. Ask at the counter for today’s price and availability.',
        price: null,
        tags: []
      }
    ]
  },

  /* ------------------------------------------------------------------------
     CABINET & COFFEE
     ------------------------------------------------------------------------ */
  cabinet: {
    eyebrow: 'Cabinet & coffee',
    title: 'House-made baking & L’Affare coffee',
    paragraphs: [
      'The cabinet carries a large selection of house-made baking and fresh food, with gluten-free, vegetarian, vegan and keto options.',
      'Coffee is Cafe L’Affare, roasted in Wellington and made by trained baristas. Food is made fresh on site every day, including seasonal micro greens and vegetables grown for the kitchen.'
    ],
    favouritesTitle: 'Reviewers often mention',
    favourites: [
      'Cinnamon buns',
      'Muffins',
      'Sausage rolls',
      'Frittata',
      'Carrot cake',
      'Feijoa macaroons',
      'Roast cauliflower soup',
      'Broccoli and blue cheese soup'
    ],
    favouritesNote: 'Not all of these are on the menu every day — ask what is in the cabinet.',
    imageSrc: 'https://images.squarespace-cdn.com/content/v1/5e6024cc4107252eb7acf133/34bf8a9e-1fde-418c-94bf-e7a72e44ede4/Cinnamon+Brioche+Harbour+House+Cafe+Whitianga.jpg?format=1000w',
    imageAlt: 'A flat white coffee beside a cream-topped cinnamon brioche on a timber table.',
    imageCaption: 'A flat white and cinnamon brioche'
  },

  /* ------------------------------------------------------------------------
     FUNCTIONS, CATERING & CAKES
     ------------------------------------------------------------------------ */
  functions: {
    eyebrow: 'Gather here',
    title: 'Functions, catering & cakes',
    intro: 'Book the villa for a private function, birthday or baby shower, or ask us to cater. The cafe seats up to 80 people inside and out, and large bookings are welcome.',
    points: [
      { icon: 'users', title: 'Group bookings', text: 'Private functions, birthdays, baby showers and large bookings, inside or on the deck.' },
      { icon: 'fork', title: 'Catering', text: 'Fresh, house-made food for your gathering.' },
      { icon: 'cake', title: 'Cakes & cupcakes', text: 'Birthday and speciality cakes, plus cupcakes.' }
    ],
    noLiquorNote: 'Please note: the cafe does not hold a liquor licence.',
    emailCta: 'Email an enquiry',
    callCta: 'Call',
    imageAlt: 'Illustration of the cafe deck with a table, two chairs and an umbrella, looking out over the estuary.',
    imageCaption: 'Illustrated: the deck at The Harbour House'
  },

  /* ------------------------------------------------------------------------
     REVIEWS — Google excerpts plus paraphrased reviews from the cafe's
     own About page. Attribute Google reviews to name + Google, and website
     reviews to name + "via cafe website".
     ------------------------------------------------------------------------ */
  reviews: {
    eyebrow: 'Google reviews',
    title: 'What guests are saying',
    intro: 'A few recent comments from Google and the cafe’s website. Ratings checked 29 Dec 2026.',
    summaryLabel: 'Google reviews',
    secondaryLabel: 'on Facebook',
    checkedLabel: 'Checked',
    items: [
      {
        name: 'Luke V',
        rating: 5,
        source: 'Google',
        date: 'Aug 2026',
        quote: 'Gluten-free options, excellent food, generous portions, friendly staff and quick service.'
      },
      {
        name: 'Helga N',
        rating: 5,
        source: 'Google',
        date: 'Oct 2026',
        quote: 'Warm atmosphere, great view, good coffee and delicious food.'
      },
      {
        name: 'Kenny B',
        rating: 5,
        source: 'Google',
        date: 'Sep 2026',
        quote: 'Friendliest staff, nothing too much trouble, food fantastic.'
      },
      {
        name: 'Claire K',
        rating: 5,
        source: 'Google',
        date: 'Oct 2026',
        quote: 'Keto friendly, great atmosphere, friendly staff, lovely water views. The keto bliss ball was delicious.'
      },
      {
        name: 'Arthur C',
        rating: 5,
        source: 'Google',
        date: 'Apr 2026',
        quote: 'Friendliness was fantastic, recommendations perfect, a relaxed time and views from the large windows.'
      },
      {
        name: 'Gabi',
        rating: 5,
        source: 'via cafe website',
        quote: 'Friendly staff, a beautiful view and awesome food — the avocado toast and vegetarian nachos stood out.'
      },
      {
        name: 'Isabella',
        rating: 5,
        source: 'via cafe website',
        quote: 'Lovely breakfast with friendly staff and a sea view. Child friendly, with a playground nearby and a kids menu.'
      }
    ],
    note: 'Google excerpts are lightly edited for length, names as shown on Google. Reviews marked “via cafe website” are paraphrased from the cafe’s About page.'
  },

  /* ------------------------------------------------------------------------
     VISIT — hours table, contact details, map
     ------------------------------------------------------------------------ */
  visit: {
    eyebrow: 'Visit',
    title: 'Find us on The Esplanade',
    intro: 'Right beside Whitianga Wharf, overlooking the estuary. An easy walk from the Whitianga Ferry (Flaxmill Bay / Cooks Beach) and close to the pirate ship playground.',
    hoursTitle: 'Opening hours',
    contactTitle: 'Contact',
    directionsCta: 'Get directions',
    directionsNote: 'Opens in Google Maps.',
    mapTitle: 'Google map showing The Harbour House Cafe at 11 The Esplanade, Whitianga',
    mapNote: 'Map loads from Google Maps.'
  },

  /* ------------------------------------------------------------------------
     FOOTER — demo disclosure, credit and links
     ------------------------------------------------------------------------ */
  footer: {
    blurb: 'Fresh all-day food, house-made baking and epic coffee beside Whitianga Wharf.',
    exploreTitle: 'Explore',
    contactTitle: 'Contact',
    followTitle: 'Links',
    demoTitle: 'Concept demo',
    demoText: 'This is a concept demo for The Harbour House Cafe. It is not the official website, and the menu, hours and details shown here must be confirmed with the cafe before launch.',
    officialNote: 'Official site:',
    photoCredit: 'Photos from the cafe’s current website, demo only.',
    updated: 'Content checked 29 Dec 2026 from public listings and the cafe’s website.',
    creditLead: 'Demo design by',
    creditName: 'Alexis Fiolleau',
    creditSite: 'potowai.tech',
    creditUrl: 'https://potowai.tech'
  }
};
