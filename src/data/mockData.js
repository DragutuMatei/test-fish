export const categories = [
    {
        id: 'lansete',
        name: 'Lansete',
        icon: '🎣',
        subcategories: [
            { id: 'spinning', name: 'Spinning' },
            { id: 'feeder', name: 'Feeder' },
            { id: 'cra', name: 'Crap' },
            { id: 'telescopice', name: 'Telescopice' }
        ]
    },
    {
        id: 'mulinete',
        name: 'Mulinete',
        icon: '⚙️',
        subcategories: [
            { id: 'fata', name: 'Frână Față' },
            { id: 'spate', name: 'Frână Spate' },
            { id: 'baitrunner', name: 'Baitrunner' }
        ]
    },
    {
        id: 'momeli',
        name: 'Momeli',
        icon: '🐟',
        subcategories: [
            { id: 'boiles', name: 'Boiles' },
            { id: 'pelete', name: 'Pelete' },
            { id: 'fainuri', name: 'Făinuri' },
            { id: 'artificiale', name: 'Artificiale' }
        ]
    },
    {
        id: 'accesorii',
        name: 'Accesorii',
        icon: '🧰',
        subcategories: [
            { id: 'fire', name: 'Fire' },
            { id: 'carlige', name: 'Cârlige' },
            { id: 'plumbi', name: 'Plumbi' },
            { id: 'genti', name: 'Genți' }
        ]
    },
    {
        id: 'imbracaminte',
        name: 'Îmbrăcăminte',
        icon: '👕',
        subcategories: [
            { id: 'geci', name: 'Geci & Pantaloni' },
            { id: 'incaltaminte', name: 'Încălțăminte' },
            { id: 'ochelari', name: 'Ochelari' }
        ]
    }
];

export const brands = ['Shimano', 'Daiwa', 'Okuma', 'Rapala', 'Berkley', 'Savage Gear', 'Fox', 'Nash'];

export const products = [
    {
        id: 1,
        title: "Lansetă Shimano Spinning 2.4m Premium",
        price: 249.99,
        oldPrice: 320.00,
        category: 'lansete',
        subcategory: 'spinning',
        brand: 'Shimano',
        rating: 4.8,
        reviewsCount: 203,
        description: "Lanseta Shimano Spinning 2.4m este o alegere excelentă pentru pescarii care caută performanță și durabilitate. Construită din carbon de înaltă calitate, această lansetă oferă o acțiune rapidă și o sensibilitate deosebită.",
        benefits: [
            "Construcție din carbon High Modulus",
            "Inele SiC rezistente la coroziune",
            "Mandrină ergonomică",
            "Acțiune rapidă de vârf"
        ],
        variants: [
            { id: 'v1', name: '2.10m / 10-30g', sku: 'SHL-SP-210', stock: true, price: 229.99, oldPrice: 290.00 },
            { id: 'v2', name: '2.40m / 15-40g', sku: 'SHL-SP-240', stock: true, price: 249.99, oldPrice: 320.00 },
            { id: 'v3', name: '2.70m / 20-50g', sku: 'SHL-SP-270', stock: false, price: 279.99, oldPrice: 350.00 }
        ],
        images: [
            "https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=800",
            "https://images.unsplash.com/photo-1598516065509-c18731336c5b?w=800",
            "https://images.unsplash.com/photo-1536704689253-157d6059d040?w=800"
        ],
        specs: [
            { label: "Lungime", value: "2.40m" },
            { label: "Lungime transport", value: "125cm" },
            { label: "Putere aruncare", value: "15-40g" },
            { label: "Număr tronsoane", value: "2" },
            { label: "Greutate", value: "185g" },
            { label: "Număr inele", value: "8" }
        ],
        reviews: [
            { id: 1, user: "Andrei P.", rating: 5, date: "12 Oct 2025", comment: "O lansetă superbă, foarte ușoară și senzitivă. Recomand!" },
            { id: 2, user: "Marius I.", rating: 4, date: "05 Nov 2025", comment: "Raport calitate/preț foarte bun. Finisaje de calitate." }
        ],
        image: "https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=800",
        badges: [{ text: "Nou", type: "new" }, { text: "-22%", type: "discount" }],
        inStock: true,
        isPromo: true
    },
    {
        id: 2,
        title: "Mulineta Daiwa Ninja LT 2500",
        price: 345.00,
        oldPrice: 410.00,
        category: 'mulinete',
        subcategory: 'fata',
        brand: 'Daiwa',
        rating: 4.9,
        reviewsCount: 156,
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800",
        badges: [{ text: "Top Vânzări", type: "hot" }],
        inStock: true,
        isPromo: true
    },
    {
        id: 3,
        title: "Boiles CPK 20mm Squid & Capsuna",
        price: 45.0
        ,
        category: 'momeli',
        subcategory: 'boiles',
        brand: 'CPK',
        rating: 4.7,
        reviewsCount: 89,
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800",
        badges: [],
        inStock: true,
        isPromo: false
    },
    {
        id: 4,
        title: "Fir Textil Berkley 300m",
        price: 89.00,
        category: 'accesorii',
        subcategory: 'fire',
        brand: 'Berkley',
        rating: 4.7,
        reviewsCount: 89,
        image: "https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=800",
        badges: [{ text: "Top", type: "popular" }],
        inStock: true,
        isPromo: false
    },
    {
        id: 5,
        title: "Geantă Fox Voyager",
        price: 459.99,
        oldPrice: 599.99,
        category: 'accesorii',
        subcategory: 'genti',
        brand: 'Fox',
        rating: 4.8,
        reviewsCount: 56,
        image: "https://images.unsplash.com/photo-1540265243147-36e788c03c51?w=800",
        badges: [{ text: "-23%", type: "discount" }],
        inStock: false,
        isPromo: true
    },
    {
        id: 6,
        title: "Lansetă Okuma Crap 3.9m",
        price: 320.00,
        category: 'lansete',
        subcategory: 'crap',
        brand: 'Okuma',
        rating: 4.6,
        reviewsCount: 22,
        image: "https://images.unsplash.com/photo-1628151015968-3a4792078e5c?w=800",
        badges: [],
        inStock: true,
        isPromo: false
    },
    {
        id: 7,
        title: "Mulinetă Okuma Powerliner",
        price: 299.00,
        category: 'mulinete',
        subcategory: 'baitrunner',
        brand: 'Okuma',
        rating: 4.7,
        reviewsCount: 95,
        image: "https://images.unsplash.com/photo-1536704689253-157d6059d040?w=800",
        badges: [],
        inStock: true,
        isPromo: false
    },
    {
        id: 8,
        title: "Boiles Nash 1kg",
        price: 55.00,
        category: 'momeli',
        subcategory: 'boiles',
        brand: 'Nash',
        rating: 5.0,
        reviewsCount: 210,
        image: "https://images.unsplash.com/photo-1523349122880-44486cb73bb8?w=800",
        badges: [{ text: "Top Vanzari", type: "popular" }],
        inStock: true,
        isPromo: false
    },
    {
        id: 9,
        title: "Geaca Impermeabila Savage Gear",
        price: 550.00,
        oldPrice: 700.00,
        category: 'imbracaminte',
        subcategory: 'geci',
        brand: 'Savage Gear',
        rating: 4.9,
        reviewsCount: 15,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
        badges: [{ text: "-21%", type: "discount" }],
        inStock: true,
        isPromo: true
    },
    {
        id: 10,
        title: "Carlige Fox Curve Shank",
        price: 25.00,
        category: 'accesorii',
        subcategory: 'carlige',
        brand: 'Fox',
        rating: 4.8,
        reviewsCount: 300,
        image: "https://images.unsplash.com/photo-1553531384-cc64ac80f931?w=800",
        badges: [],
        inStock: true,
        isPromo: false
    }
];
