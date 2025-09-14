const products = [
    {
        id: 1,
        name: "Brightening Serum",
        price: 40.00,
        imageURL: "../src/assets/bestSellers/Brand and Packaging Design for Mistiquem - World Brand Design Society.jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "A lightweight serum packed with brightening actives that help even out skin tone and restore a natural glow. Perfect for dull, tired-looking skin that needs a radiant boost."
    },
    {
        id: 2,
        name: "Biblioteque Eau de Parfum",
        price: 50.00,
        imageURL: "../src/assets/bestSellers/cecily knight _ legacy of gods _ god of wrath.jpeg",
        category: "fragrance",
        page: "/fragrance",
        description: "A warm and inviting fragrance with notes of peach, plum, and leather blended into a soft bouquet of violet and musk. It captures the cozy atmosphere of a hidden library."
    },
    {
        id: 3,
        name: "Vitamin C Hyaluron Serum",
        price: 20.50,
        imageURL: "../src/assets/bestSellers/download (3).jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "This serum combines Vitamin C with hyaluronic acid to hydrate deeply while brightening the complexion. It leaves skin looking plump, smooth, and refreshed."
    },
    {
        id: 4,
        name: "Rhode Peptide Lip Tint",
        price: 70.00,
        imageURL: "../src/assets/bestSellers/download (4).jpeg",
        category: "makeup",
        page: "/makeup",
        description: "A nourishing lip tint infused with peptides to smooth, hydrate, and enhance natural lip color. Lightweight but long-lasting, perfect for an effortless everyday look."
    },
    {
        id: 5,
        name: "Volume Boost Mascara",
        price: 10,
        imageURL: "../src/assets/bestSellers/download (5).jpeg",
        category: "makeup",
        page: "/makeup",
        description: "An intense black mascara designed to give lashes maximum volume and definition. Smudge-proof, buildable, and perfect for dramatic eyes."
    },
    {
        id: 6,
        name: "Lip Sleeping Mask",
        price: 15.00,
        imageURL: "../src/assets/bestSellers/download (6).jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "An overnight lip treatment enriched with nourishing oils and butters. It hydrates and repairs lips while you sleep, leaving them soft and supple by morning."
    },
    {
        id: 7,
        name: "Powder foundation",
        price: 30.00,
        imageURL: "../src/assets/bestSellers/download (7).jpeg",
        category: "makeup",
        page: "/makeup",
        description: "A silky powder foundation that delivers smooth coverage with a natural matte finish. Lightweight yet buildable, ideal for everyday wear."
    },
    {
        id: 8,
        name: "Fragrance Mist",
        price: 10,
        imageURL: "../src/assets/bestSellers/download (9).jpeg",
        category: "fragrance",
        page: "/fragrance",
        description: "A refreshing body mist with light floral and fruity notes. Perfect for a quick spritz during the day to stay fresh and subtly scented."
    },
    {
        id: 9,
        name: "Face Wash",
        price: 10.00,
        imageURL: "../src/assets/bestSellers/I will remove  photo background professionally within 24 hours.jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "A gentle foaming cleanser that removes impurities, dirt, and excess oil without stripping the skin’s natural moisture barrier."
    },
    {
        id: 10,
        name: "Daisy Eau De Parfum",
        price: 60.00,
        imageURL: "../src/assets/bestSellers/download (10).jpeg",
        category: "fragrance",
        page: "/fragrance",
        description: "Fresh, feminine, and playful, this iconic fragrance blends wild strawberry, violet petals, and jasmine for a youthful yet elegant scent."
    },
    {
        id: 11,
        name: "Gucci Bloom Fragrance",
        price: 100.00,
        imageURL: "../src/assets/newProduct/gucci a million kisses in your lifetime.jpeg",
        category: "fragrance",
        page: "/fragrance",
        description: "A modern floral fragrance with notes of jasmine, tuberose, and rangoon creeper. Designed to celebrate the authenticity and vitality of women."
    },
    {
        id: 12,
        name: "Chanel Chance Fragrance",
        price: 200.00,
        imageURL: "../src/assets/newProduct/CHANEL CHANCE EAU FRAÎCHE Eau de Toilette Spray _ Nordstrom.jpeg",
        category: "fragrance",
        page: "/fragrance",
        description: "A sparkling, youthful fragrance with vibrant citrus, jasmine, and white musk. The scent of spontaneity, perfect for anyone who embraces adventure."
    },
    {
        id: 13,
        name: "Miss Dior Fragrance",
        price: 200.00,
        imageURL: "../src/assets/newProduct/miss dior.jpeg",
        category: "fragrance",
        page: "/fragrance",
        description: "Elegant and timeless, Miss Dior is a romantic blend of rose, patchouli, and mandarin. A fragrance that speaks of love and sophistication."
    },
    {
        id: 14,
        name: "YSL Libre Fragrance",
        price: 150.00,
        imageURL: "../src/assets/newProduct/Yves Saint Laurent Libre Eau de Parfum 3 oz_.jpeg",
        category: "fragrance",
        page: "/fragrance",
        description: "A bold and sensual scent that balances lavender and orange blossom with a hint of vanilla. For the woman who lives by her own rules."
    },
    {
        id: 15,
        name: "CeraVe Foaming Cleanser",
        price: 15.00,
        imageURL: "../src/assets/newProduct/download (12).jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "Developed with dermatologists, this foaming cleanser removes oil, dirt, and makeup while protecting the skin barrier with ceramides."
    },
    {
        id: 16,
        name: "Purifying Gel Cleanser",
        price: 20.00,
        imageURL: "../src/assets/newProduct/download (11).jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "A refreshing gel cleanser infused with botanicals that purify pores and reduce impurities, leaving skin clean and balanced."
    },
    {
        id: 17,
        name: "Radiant Creamy Concealer",
        price: 15.00,
        imageURL: "../src/assets/newProduct/NARS Radiant Creamy Concealer _ Nordstrom.jpeg",
        category: "makeup",
        page: "/makeup",
        description: "A bestselling concealer that delivers luminous, buildable coverage. Perfect for brightening under eyes and hiding imperfections."
    },
    {
        id: 18,
        name: "ILIA Serum Foundation",
        price: 12.00,
        imageURL: "../src/assets/newProduct/Search_ 18 results found for _foundation_.jpeg",
        category: "makeup",
        page: "/makeup",
        description: "A lightweight, serum-like foundation that blends effortlessly into the skin. It provides a natural finish with a boost of skincare benefits."
    },
    {
        id: 19,
        name: "SHEGLAM Liquid Blush",
        price: 10.00,
        imageURL: "../src/assets/newProduct/SHEGLAM Color Bloom Liquid Blush Makeup for Cheeks Matte Finish - Petal Talk.jpeg",
        category: "makeup",
        page: "/makeup",
        description: "A highly pigmented liquid blush that blends seamlessly into the skin for a natural, healthy flush of color. Long-lasting and buildable."
    },
    {
        id: 20,
        name: "Moisturizing Cream",
        price: 9.00,
        imageURL: "../src/assets/newProduct/The 12 Best Face Moisturizers to Buy Right Now.jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "A rich and soothing cream designed to lock in moisture and keep skin hydrated throughout the day. Gentle enough for sensitive skin."
    },
    {
        id: 21,
        name: "The Ordinary",
        price: 15.00,
        imageURL: "../src/assets/newProduct/The Ordinary.jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "A science-driven skincare solution offering targeted treatments. Known for its effective ingredients and affordable price point."
    },
    {
        id: 22,
        name: "Beauty Blender Sponge",
        price: 5.00,
        imageURL: "../src/assets/newProduct/MAD FOR MAKEUP - Pretty Perfect Monster.jpeg",
        category: "makeup",
        description: "A soft, versatile blending sponge that makes foundation and concealer application seamless. Expands when damp for flawless coverage."
    },
    {
        id: 23,
        name: "Soothing Aloe Vera Gel",
        price: 15.00,
        imageURL: "../src/assets/moreProducts/23 Under-the-Radar Korean Beauty Products People in Seoul Are Obsessed With.jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "A multi-purpose soothing gel that hydrates, cools, and calms irritated skin with the natural power of aloe vera."
    },
    {
        id: 24,
        name: "Ariana Grande Fragrance",
        price: 150.00,
        imageURL: "../src/assets/moreProducts/Cloud.jpeg",
        category: "fragrance",
        page: "/fragrance",
        description: "A dreamy and sweet fragrance with notes of lavender blossom, juicy pear, and coconut. Playful yet sophisticated."
    },
    {
        id: 25,
        name: "Peptide glazing Fluid",
        price: 30.00,
        imageURL: "../src/assets/moreProducts/download (15).jpeg",
        category: "makeup",
        page: "/makeup",
        description: "A glow-enhancing fluid powered by peptides that hydrate and smooth the skin, giving a radiant, dewy finish."
    },
    {
        id: 26,
        name: "Lash Curler",
        price: 10.00,
        imageURL: "../src/assets/moreProducts/download (16).jpeg",
        category: "makeup",
        page: "/makeup",
        description: "An easy-to-use lash curler that lifts and curls lashes instantly, creating a wide-eyed look with or without mascara."
    },
    {
        id: 27,
        name: "Fenty Beauty Highlighter",
        price: 50.00,
        imageURL: "../src/assets/moreProducts/download (17).jpeg",
        category: "makeup",
        page: "/makeup",
        description: "A universally flattering highlighter with a creamy powder formula that melts into the skin for a blinding glow."
    },
    {
        id: 28,
        name: "Rare Beauty Lipsticks",
        price: 30.00,
        imageURL: "../src/assets/moreProducts/download (18).jpeg",
        category: "makeup",
        page: "/makeup",
        description: "Smooth, pigmented lipsticks created for all-day comfort and bold color payoff. A must-have for any lipstick lover."
    },
    {
        id: 29,
        name: "Radiant Creamy Concealer",
        price: 15.00,
        imageURL: "../src/assets/moreProducts/download (19).jpeg",
        category: "makeup",
        page: "/makeup",
        description: "A creamy, blendable concealer that brightens dark circles, covers blemishes, and leaves a radiant finish."
    },
    {
        id: 30,
        name: "Perfect Marc Jacobs",
        price: 150.00,
        imageURL: "../src/assets/moreProducts/Perfect Marc Jacobs Fr.jpeg",
        category: "fragrance",
        page: "/fragrance",
        description: "A playful, modern fragrance with notes of daffodil, rhubarb, almond milk, and cedarwood. Chic and uplifting."
    },
    {
        id: 31,
        name: "Pink Headband",
        price: 5.00,
        imageURL: "../src/assets/moreProducts/download (20).jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "A soft, stretchable headband perfect for keeping hair away from your face during skincare routines or makeup application."
    },
    {
        id: 32,
        name: "Shea Sugar Scrub",
        price: 20.00,
        imageURL: "../src/assets/moreProducts/tree hut_.jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "An exfoliating body scrub made with shea butter and sugar crystals to buff away dead skin and leave it silky smooth."
    },
    {
        id: 33,
        name: "Black Opium YSL",
        price: 200.00,
        imageURL: "../src/assets/moreProducts/YSL Beauty, Perfumes & Makeup _ SEPHORA UK.jpeg",
        category: "fragrance",
        page: "/fragrance",
        description: "A seductive fragrance blending coffee, vanilla, and white flowers. Bold, addictive, and unforgettable."
    },
    {
        id: 34,
        name: "Mac Matte Lipsticks",
        price: 5.00,
        imageURL: "../src/assets/moreProducts/The 10 best-selling MAC matte lipsticks.jpeg",
        category: "makeup",
        page: "/makeup",
        description: "Classic matte lipsticks with high pigment and a comfortable, non-drying formula. Available in a range of iconic shades."
    },
    {
        id: 35,
        name: "Sleeping Mask",
        price: 15.00,
        imageURL: "../src/assets/moreProducts/download (21).jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "An intensive overnight mask that nourishes and hydrates deeply, helping skin recover and glow by morning."
    },
    {
        id: 36,
        name: "Valentino Fragrance",
        price: 145.00,
        imageURL: "../src/assets/moreProducts/download (22).jpeg",
        category: "fragrance",
        page: "/fragrance",
        description: "An elegant and modern fragrance with floral and woody notes. Designed for confidence and bold femininity."
    },
    {
        id: 37,
        name: "Dove Deodorant",
        price: 3.00,
        imageURL: "../src/assets/moreProducts/I have ever seen this but I so badly want it 🩷.jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "A gentle deodorant that provides long-lasting freshness while moisturizing and protecting sensitive underarm skin."
    },
    {
        id: 38,
        name: "La Nuit Tresor",
        price: 30.00,
        imageURL: "../src/assets/moreProducts/Lancome La Nuit Tresor Eau De Parfum 50ml.jpeg",
        category: "fragrance",
        page: "/fragrance",
        description: "A sensual fragrance with notes of black rose, vanilla orchid, and incense. Perfect for evening wear."
    },
    {
        id: 39,
        name: "Eyeshadow Palette",
        price: 35.00,
        imageURL: "../src/assets/moreProducts/MAC x Terry Barber Eye See Eyeshadow Palette Review & Swatches.jpeg",
        category: "makeup",
        page: "/makeup",
        description: "A versatile eyeshadow palette featuring rich pigments in matte and shimmer finishes. Perfect for both natural and bold looks."
    },
    {
        id: 40,
        name: "Rom&nd Eyeshadow",
        price: 15.00,
        imageURL: "../src/assets/moreProducts/rom&nd pallet ☆.jpeg",
        category: "makeup",
        page: "/makeup",
        description: "A Korean beauty favorite eyeshadow palette with soft, blendable shades designed for everyday wear and subtle glam."
    },
    {
        id: 41,
        name: "Barrier Moisture Gel",
        price: 12.00,
        imageURL: "../src/assets/moreProducts/Skintific 5x Ceramide Moisturizer 80g.jpeg",
        category: "skin care",
        page: "/skin-care",
        description: "A lightweight gel moisturizer infused with ceramides that strengthen the skin barrier while providing deep hydration."
    },
    {
        id: 42,
        name: "Versace Crystal Noir",
        price: 120.00,
        imageURL: "../src/assets/moreProducts/Versace _ Crystal Noir.jpeg",
        category: "fragrance",
        page: "/fragrance",
        description: "A luxurious and mysterious fragrance combining notes of amber, sandalwood, and gardenia. Sensual and unforgettable."
    },
];
export default products;