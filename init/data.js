const sampleListings = [
  // =========================================================================
  // BIHAR KE FAMOUS HOTELS & STAYS (12 Listings)
  // =========================================================================
  {
    title: "Hotel Maurya, Patna",
    description:
      "Patna's iconic 5-star landmark overlooking Gandhi Maidan, known for royal Bihari hospitality, fine dining, and luxury suites.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 8500,
    location: "Fraser Road, Patna, Bihar",
    country: "India",
  },
  {
    title: "Hotel Chanakya, Patna",
    description:
      "Premier business and heritage hotel near Patna Junction offering spacious rooms, multi-cuisine restaurants, and banquet halls.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 5800,
    location: "Beer Chand Patel Path, Patna, Bihar",
    country: "India",
  },
  {
    title: "Lemon Tree Premier, Patna",
    description:
      "Contemporary upscale hotel in the heart of Patna featuring modern rooms, a rooftop swimming pool, and vibrant cafes.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 6200,
    location: "Exhibition Road, Patna, Bihar",
    country: "India",
  },
  {
    title: "Taj City Centre, Patna",
    description:
      "Modern luxury destination in Patna offering Taj signature hospitality, elegant interiors, and world-class dining.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 11500,
    location: "Dakbunglow Crossing, Patna, Bihar",
    country: "India",
  },
  {
    title: "Hotel Bodhgaya Regency",
    description:
      "A serene luxury retreat just minutes away from the sacred Mahabodhi Temple with lush gardens and peaceful ambience.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 5500,
    location: "Bodh Gaya, Gaya, Bihar",
    country: "India",
  },
  {
    title: "The Royal Residency, Bodh Gaya",
    description:
      "Top-rated pilgrimage and leisure hotel in Bodh Gaya featuring tranquil courtyards, spacious rooms, and warm service.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 6000,
    location: "Domuhan Road, Bodh Gaya, Bihar",
    country: "India",
  },
  {
    title: "Oaks Bodhgaya",
    description:
      "International-standard boutique hotel in Bodh Gaya offering contemporary rooms, wellness facilities, and temple proximity.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 4800,
    location: "Near Thai Monastery, Bodh Gaya, Bihar",
    country: "India",
  },
  {
    title: "Hotel Viraat Inn, Gaya",
    description:
      "Comfortable and modern stay in Gaya city, ideally located for visitors traveling to Vishnupad Temple and Bodh Gaya.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 3600,
    location: "Station Road, Gaya, Bihar",
    country: "India",
  },
  {
    title: "The Indo Hokke Hotel, Rajgir",
    description:
      "Japanese-style heritage hotel nestled near the hills and hot springs of Rajgir, offering serene Zen hospitality.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 5200,
    location: "Rajgir, Nalanda, Bihar",
    country: "India",
  },
  {
    title: "Pandu Pokhar Resort, Rajgir",
    description:
      "Scenic eco-resort located beside historical hills in Rajgir with modern cottages, lawns, and family-friendly amenities.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 4100,
    location: "Kund Area, Rajgir, Bihar",
    country: "India",
  },
  {
    title: "The Royal Phular, Muzaffarpur",
    description:
      "Well-known upscale hotel in Muzaffarpur offering stylish suites, fine dining, and top-tier hospitality for business stays.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1596436889106-be35e843f974?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 3900,
    location: "Mithanpura, Muzaffarpur, Bihar",
    country: "India",
  },
  {
    title: "Hotel Chinmaye Inn, Bhagalpur",
    description:
      "Silk City's premier boutique hotel featuring clean modern interiors, warm service, and convenient city access.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 3400,
    location: "Tilka Manjhi, Bhagalpur, Bihar",
    country: "India",
  },

  // =========================================================================
  // RAJASTHAN (5 Listings)
  // =========================================================================
  {
    title: "Rambagh Palace, Jaipur",
    description:
      "Former residence of the Maharaja of Jaipur, famously known as the Jewel of Jaipur with royal gardens and peacock lawns.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 42000,
    location: "Bhawani Singh Road, Jaipur, Rajasthan",
    country: "India",
  },
  {
    title: "Taj Lake Palace, Udaipur",
    description:
      "Iconic white marble floating palace situated in the middle of Lake Pichola offering royal Mewar experiences.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1587474260584-136574528ed5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 38000,
    location: "Lake Pichola, Udaipur, Rajasthan",
    country: "India",
  },
  {
    title: "Umaid Bhawan Palace, Jodhpur",
    description:
      "One of the world's largest private residences, perched high above the Blue City with golden sandstone architecture.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 45000,
    location: "Circuit House Road, Jodhpur, Rajasthan",
    country: "India",
  },
  {
    title: "Suryagarh, Jaisalmer",
    description:
      "A magnificent fortress hotel on the edge of the Thar Desert blending ancient craftsmanship with modern luxury.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 26000,
    location: "Kahala Phata, Jaisalmer, Rajasthan",
    country: "India",
  },
  {
    title: "The Oberoi Vanyavilas, Ranthambore",
    description:
      "Luxury jungle resort near Ranthambore Tiger Reserve featuring royal canvas tents and private walled gardens.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 36000,
    location: "Sawai Madhopur, Rajasthan",
    country: "India",
  },

  // =========================================================================
  // DELHI & UTTAR PRADESH (5 Listings)
  // =========================================================================
  {
    title: "The Leela Palace, New Delhi",
    description:
      "Opulent Lutyens-inspired palace hotel in Chanakyapuri featuring a rooftop infinity pool and world-class dining.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 29000,
    location: "Chanakyapuri, New Delhi",
    country: "India",
  },
  {
    title: "ITC Maurya, New Delhi",
    description:
      "Iconic LEED Platinum luxury hotel renowned for hosting heads of state and the legendary Bukhara restaurant.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1561501900-3701fa6a0864?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 24000,
    location: "Sardar Patel Marg, New Delhi",
    country: "India",
  },
  {
    title: "The Oberoi Amarvilas, Agra",
    description:
      "Unrivalled luxury hotel located just 600 meters from the Taj Mahal with private balconies facing the monument.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 39000,
    location: "Taj East Gate Road, Agra, Uttar Pradesh",
    country: "India",
  },
  {
    title: "Taj Ganges, Varanasi",
    description:
      "Peaceful 12-acre garden sanctuary in the spiritual heart of Varanasi, blending calm luxury with ancient culture.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 16500,
    location: "Nadesar Palace Grounds, Varanasi, Uttar Pradesh",
    country: "India",
  },
  {
    title: "Taj Mahal, Lucknow",
    description:
      "Grand heritage-style hotel on the banks of the Gomti River celebrating Nawabi Awadhi elegance and hospitality.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 14000,
    location: "Gomti Nagar, Lucknow, Uttar Pradesh",
    country: "India",
  },

  // =========================================================================
  // MAHARASHTRA & GOA (4 Listings)
  // =========================================================================
  {
    title: "The Oberoi, Mumbai",
    description:
      "Sleek luxury hotel overlooking Marine Drive and the Arabian Sea, offering quiet sophistication in South Mumbai.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 27000,
    location: "Nariman Point, Mumbai, Maharashtra",
    country: "India",
  },
  {
    title: "JW Marriott, Pune",
    description:
      "Landmark luxury property on Senapati Bapat Road featuring panoramic hill views, fine dining, and vibrant nightlife.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1549294413-26f195200c16?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 15500,
    location: "Senapati Bapat Road, Pune, Maharashtra",
    country: "India",
  },
  {
    title: "Taj Exotica Resort & Spa, Goa",
    description:
      "Mediterranean-style beachfront resort spread across 56 acres of lush gardens along Benaulim Beach in South Goa.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 24500,
    location: "Benaulim, South Goa, Goa",
    country: "India",
  },
  {
    title: "W Goa, Vagator Beach",
    description:
      "Vibrant luxury beach resort set against the dramatic red cliffs of Vagator with infinity pools and ocean decks.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 22000,
    location: "Vagator, North Goa, Goa",
    country: "India",
  },

  // =========================================================================
  // KERALA, KARNATAKA & TAMIL NADU (6 Listings)
  // =========================================================================
  {
    title: "Kumarakom Lake Resort, Kerala",
    description:
      "Award-winning heritage resort along Vembanad Lake featuring traditional Kerala villas and infinity meandering pools.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 23000,
    location: "Kumarakom, Kerala",
    country: "India",
  },
  {
    title: "Windermere Estate, Munnar",
    description:
      "Boutique hillside retreat surrounded by misty cardamom and tea plantations in the Western Ghats of Kerala.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 11500,
    location: "Munnar, Kerala",
    country: "India",
  },
  {
    title: "The Leela Palace, Bengaluru",
    description:
      "Grand Vijayanagara-inspired palace hotel surrounded by nine acres of lush gardens in the heart of Bengaluru.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 21000,
    location: "Old Airport Road, Bengaluru, Karnataka",
    country: "India",
  },
  {
    title: "Evolve Back, Coorg",
    description:
      "Eco-luxury plantation resort nestled inside a 300-acre coffee and spice estate with private pool villas.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 28000,
    location: "Siddapur, Coorg, Karnataka",
    country: "India",
  },
  {
    title: "ITC Grand Chola, Chennai",
    description:
      "Colossal palatial hotel inspired by the Chola dynasty, featuring grand marble pillars and multiple fine-dining venues.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 18500,
    location: "Guindy, Chennai, Tamil Nadu",
    country: "India",
  },
  {
    title: "The Tamara, Kodaikanal",
    description:
      "Restored 19th-century heritage hillside resort offering panoramic views of the Palani Hills and cool pine forests.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 16000,
    location: "Kodaikanal, Tamil Nadu",
    country: "India",
  },

  // =========================================================================
  // HIMACHAL, UTTARAKHAND & JAMMU & KASHMIR (6 Listings)
  // =========================================================================
  {
    title: "Wildflower Hall, Shimla",
    description:
      "An Oberoi Resort perched at 8,250 feet in the Himalayas with outdoor heated whirlpools and cedar forest views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 34000,
    location: "Chharabra, Shimla, Himachal Pradesh",
    country: "India",
  },
  {
    title: "Span Resort & Spa, Manali",
    description:
      "Riverside luxury resort beside the Beas River surrounded by walnut orchards and snow-covered mountain peaks.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 15000,
    location: "Kullu-Manali Highway, Himachal Pradesh",
    country: "India",
  },
  {
    title: "Ananda in the Himalayas, Rishikesh",
    description:
      "World-renowned luxury wellness and Ayurveda retreat housed in a Maharaja's palace estate overlooking the Ganges valley.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1545389336-cf090694435e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 44000,
    location: "Narendra Nagar, Rishikesh, Uttarakhand",
    country: "India",
  },
  {
    title: "The Naini Retreat, Nainital",
    description:
      "Historic heritage hotel overlooking the emerald Naini Lake, featuring colonial architecture and warm fireplaces.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 13500,
    location: "Ayarpatta Slopes, Nainital, Uttarakhand",
    country: "India",
  },
  {
    title: "The Lalit Grand Palace, Srinagar",
    description:
      "Royal palace hotel framed by the Zabarwan mountains with sweeping views of Dal Lake and Mughal gardens.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 25000,
    location: "Gupkar Road, Srinagar, Jammu & Kashmir",
    country: "India",
  },
  {
    title: "The Khyber Himalayan Resort, Gulmarg",
    description:
      "India's premier ski resort perched at 8,825 feet offering direct views of the Affarwat peaks and Gondola access.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 31000,
    location: "Gulmarg, Jammu & Kashmir",
    country: "India",
  },

  // =========================================================================
  // EAST, WEST & NORTH-EAST INDIA (9 Listings)
  // =========================================================================
  {
    title: "Taj Falaknuma Palace, Hyderabad",
    description:
      "Former palace of the Nizam perched 2,000 feet above Hyderabad featuring Venetian chandeliers and horse-drawn carriages.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 41000,
    location: "Engine Bowli, Hyderabad, Telangana",
    country: "India",
  },
  {
    title: "The Oberoi Grand, Kolkata",
    description:
      "Known as the Grande Dame of Chowringhee, combining classic Victorian elegance with serene courtyard pools.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 16500,
    location: "Jawaharlal Nehru Road, Kolkata, West Bengal",
    country: "India",
  },
  {
    title: "Mayfair Tea Resort, Darjeeling",
    description:
      "Heritage boutique resort nestled in the misty Himalayan foothills offering stunning views of Mount Kanchenjunga.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 12000,
    location: "The Mall, Darjeeling, West Bengal",
    country: "India",
  },
  {
    title: "The Fern Residency, Ahmedabad",
    description:
      "Upscale eco-friendly hotel in Gujarat's cultural capital with contemporary suites and easy access to Sabarmati Riverfront.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1596436889106-be35e843f974?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 6800,
    location: "Subhash Bridge, Ahmedabad, Gujarat",
    country: "India",
  },
  {
    title: "Taj Swarna, Amritsar",
    description:
      "Luxury modern hotel minutes from the Golden Temple, blending Punjabi warmth with refined architectural style.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 11000,
    location: "Outer Circular Road, Amritsar, Punjab",
    country: "India",
  },
  {
    title: "Vivanta Guwahati, Assam",
    description:
      "North-East India's premier 5-star business and leisure hotel inspired by Assamese culture and lush green hills.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 9500,
    location: "Khanapara, Guwahati, Assam",
    country: "India",
  },
  {
    title: "Mayfair Lagoon, Bhubaneswar",
    description:
      "Expansive 10-acre resort in Odisha featuring artificial lagoons, lush gardens, and luxurious cottages.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 10500,
    location: "Jaydev Vihar, Bhubaneswar, Odisha",
    country: "India",
  },
  {
    title: "Jehan Numa Palace, Bhopal",
    description:
      "19th-century regal residence on Shamla Hills blending colonial, Italian Renaissance, and classical Greek architecture.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 13500,
    location: "Shamla Hills, Bhopal, Madhya Pradesh",
    country: "India",
  },
  {
    title: "Radisson Blu Hotel, Ranchi",
    description:
      "Jharkhand's finest upscale hotel located centrally in Ranchi offering contemporary comfort and rooftop dining.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 7800,
    location: "Main Road, Ranchi, Jharkhand",
    country: "India",
  },

  
  {
    title: "7 Hills Hotel & Resort",
    description:
      "a hotel and event property located in the Nalanda–Rajgir area of Bihar",
    image: {
      filename: "listingimage",
      url: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/550217957.jpg?k=30da10cf07e2d8a17c090558b99c31c92f0c9c7ff1d7edc66eb26d88598bb359&o=", 
    },
    price: 3200,
    location: "Bihar Sharif–Rajgir Road",
    country: "India",
  },
  {
    title: "ITC Sonar, a Luxury Collection Hotel, Kolkata",
    description:
      "a 5-star luxury business resort on JBS Haldane Avenue (opposite Science City)",
    image: {
      filename: "listingimage",
      url: "https://www.itchotels.com/content/dam/itchotels/in/umbrella/itc/hotels/itcroyalbengal-kolkata/images/overview-landing-page/overview/desktop/exterior-dusk-with-pond.png", 
    },
    price: 19498,
    location: "1 JBS Haldane Avenue, Kolkata, West Bengal 700046",
    country: "India",
  },
  {
    title: "Taj Hotels | The Taj Mahal Palace, Mumbai, Apollo Bandar, Colaba",
    description:
      "Taj Hotels is a chain of luxury hotels and a subsidiary of the Indian Hotels Company Limited, headquartered in Mumbai, India.",
    image: {
      filename: "listingimage",
      url: "https://i.pinimg.com/1200x/75/b6/f9/75b6f9756553b6a31863583ed3f2ffc9.jpg", 
    },
    price: 31624,
    location: "Apollo Bandar, Colaba, Mumbai, Maharashtra 400001",
    country: "India",
  },
];

// High-quality curated hotel, room, pool, lobby & dining photos pool (Extra 4 photos ke liye)
const extraGalleryPool = [
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
];

// Har listing ko 1 original main image + 4 rotated unique extra images milengi
const formattedListings = sampleListings.map((listing, index) => {
  const mainImg = listing.image && listing.image.url
    ? {
        url: listing.image.url,
        filename: listing.image.filename || `listing_${index}_main`,
      }
    : null;

  const images = [];
  if (mainImg) images.push(mainImg);

  // Rotate pool by listing index so adjacent hotels get different photos
  let offset = (index * 3) % extraGalleryPool.length;
  while (images.length < 5) {
    const candidateUrl = extraGalleryPool[offset % extraGalleryPool.length];
    if (!images.some((img) => img.url === candidateUrl)) {
      images.push({
        url: candidateUrl,
        filename: `listing_${index}_extra_${images.length}`,
      });
    }
    offset++;
  }

  return {
    title: listing.title,
    description: listing.description,
    image: mainImg || images[0], // Legacy fallback kept safe
    images,                      // Naya 5-photo Airbnb collage grid array
    price: listing.price,
    location: listing.location,
    country: listing.country,
  };
});

module.exports = { data: formattedListings };