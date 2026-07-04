/**
 * LUMINA GALLERY - Premium JavaScript Application
 * Awwwards inspired, vanilla JS, performance optimized.
 */

// --- DATA ---
const galleryData = [
    {
        id: 'img-1',
        src: 'images/nature_mountains.png',
        title: 'Majestic Peaks',
        category: 'Nature',
        photographer: 'Elena Rostova',
        views: '124.5K',
        camera: 'Sony A7R IV',
        lens: 'Sony FE 16-35mm f/2.8 GM',
        resolution: '8256 x 5504',
        date: 'Oct 12, 2025',
        description: 'An ultra-realistic aerial view of misty mountain peaks at golden hour. The dramatic clouds and vibrant sky create a truly cinematic atmosphere.'
    },
    {
        id: 'img-2',
        src: 'images/wildlife_tiger.png',
        title: 'Eye of the Tiger',
        category: 'Wildlife',
        photographer: 'David Atten',
        views: '89.2K',
        camera: 'Nikon Z9',
        lens: 'Nikkor Z 400mm f/2.8',
        resolution: '8256 x 5504',
        date: 'Nov 05, 2025',
        description: 'A breathtaking macro portrait capturing the intense amber eyes of a Bengal tiger. The shallow depth of field isolates the majestic subject perfectly.'
    },
    {
        id: 'img-3',
        src: 'images/technology_circuit.png',
        title: 'Quantum Core',
        category: 'Technology',
        photographer: 'Alex Chen',
        views: '215.8K',
        camera: 'Canon EOS R5',
        lens: 'Canon RF 100mm f/2.8L Macro',
        resolution: '8192 x 5464',
        date: 'Jan 22, 2026',
        description: 'A conceptual visualization of quantum computing and advanced circuitry. Glowing neon traces illuminate the dark, cyberpunk-inspired environment.'
    },
    {
        id: 'img-4',
        src: 'images/architecture_dubai.png',
        title: 'Neon Metropolis',
        category: 'Architecture',
        photographer: 'Omar Al-Fayed',
        views: '156.3K',
        camera: 'Hasselblad X2D 100C',
        lens: 'XCD 38mm f/2.5',
        resolution: '11656 x 8742',
        date: 'Feb 14, 2026',
        description: 'Stunning long-exposure architectural photography of futuristic skyscrapers in Dubai. The glass towers perfectly reflect the vibrant city lights at night.'
    },
    {
        id: 'img-5',
        src: 'images/space_nebula.png',
        title: 'Cosmic Dust',
        category: 'Space',
        photographer: 'Dr. Sarah James',
        views: '342.1K',
        camera: 'Hubble Space Telescope',
        lens: 'Wide Field Camera 3',
        resolution: '4096 x 4096',
        date: 'Mar 30, 2026',
        description: 'A breathtaking deep space nebula featuring vibrant purple and blue gas clouds. Thousands of young stars illuminate this stellar nursery.'
    },
    {
        id: 'img-6',
        src: 'images/ocean_waves.png',
        title: 'Turquoise Crest',
        category: 'Ocean',
        photographer: 'Kai Waterman',
        views: '98.7K',
        camera: 'Sony A1',
        lens: 'Sony FE 50mm f/1.2 GM (Water Housing)',
        resolution: '8640 x 5760',
        date: 'Apr 18, 2026',
        description: 'A powerful, massive turquoise wave cresting perfectly as golden sunlight pierces through the crystal clear water.'
    },
    // High-quality Unsplash fallbacks for other categories to demonstrate masonry and filtering
    {
        id: 'img-7',
        src: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1000',
        title: 'Midnight Drive',
        category: 'Cars',
        photographer: 'Marcus Vance',
        views: '76.4K',
        camera: 'Fujifilm GFX 100S',
        lens: 'GF 45-100mm f/4 R LM OIS WR',
        resolution: '11648 x 8736',
        date: 'May 02, 2026',
        description: 'Premium automotive photography capturing the sleek lines of a modern sports car under atmospheric city lights.'
    },
    {
        id: 'img-8',
        src: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1000',
        title: 'Fluidity',
        category: 'Abstract',
        photographer: 'Nina Simmons',
        views: '45.9K',
        camera: 'Phase One XF IQ4',
        lens: 'Schneider Kreuznach 120mm LS Macro',
        resolution: '14204 x 10652',
        date: 'May 15, 2026',
        description: 'Macro photography of mixed liquid metallic paint creating stunning organic, abstract shapes and vibrant color combinations.'
    },
    {
        id: 'img-9',
        src: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&q=80&w=1000',
        title: 'Michelin Art',
        category: 'Food',
        photographer: 'Chef Julian',
        views: '112.3K',
        camera: 'Canon EOS R3',
        lens: 'Canon RF 50mm f/1.2L',
        resolution: '6000 x 4000',
        date: 'Jun 01, 2026',
        description: 'Exquisite culinary presentation of a fine dining dish, featuring precise plating, microgreens, and dramatic moody lighting.'
    },
    {
        id: 'img-10',
        src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1000',
        title: 'Wanderlust',
        category: 'Travel',
        photographer: 'Sam Carter',
        views: '204.1K',
        camera: 'Sony A7C',
        lens: 'Sony FE 35mm f/1.4 GM',
        resolution: '6000 x 4000',
        date: 'Jun 10, 2026',
        description: 'An epic adventure captured at the edge of the world. The vast landscape inspires a deep sense of exploration and freedom.'
    },
    {
        id: 'img-11',
        src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000',
        title: 'Orbital View',
        category: 'Space',
        photographer: 'NASA',
        views: '512.8K',
        camera: 'ISS External Camera',
        lens: 'Custom Optics',
        resolution: '4096 x 2160',
        date: 'Jun 18, 2026',
        description: 'Looking down at Earth from the International Space Station. The glow of the atmosphere meets the dark void of space.'
    },
    {
        id: 'img-12',
        src: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&q=80&w=1000',
        title: 'Alpine Mirror',
        category: 'Nature',
        photographer: 'Elena Rostova',
        views: '143.2K',
        camera: 'Sony A7R IV',
        lens: 'Sony FE 24mm f/1.4 GM',
        resolution: '8256 x 5504',
        date: 'Jun 22, 2026',
        description: 'A perfectly still alpine lake reflecting the majestic snow-capped peaks above, captured just after dawn.'
    },
    {
        id: 'img-13',
        src: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1000',
        title: 'Classic Vintage',
        category: 'Cars',
        photographer: 'James Anderson',
        views: '88.5K',
        camera: 'Leica Q2',
        lens: 'Summilux 28mm f/1.7 ASPH',
        resolution: '8368 x 5584',
        date: 'Jul 04, 2026',
        description: 'A beautifully restored classic sports car showing off timeless design lines and flawless metallic paint.'
    },
    {
        id: 'img-14',
        src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000',
        title: 'Macro Circuitry',
        category: 'Technology',
        photographer: 'Chen Wei',
        views: '156.9K',
        camera: 'Nikon Z8',
        lens: 'Nikkor Z MC 105mm f/2.8 VR S',
        resolution: '8256 x 5504',
        date: 'Aug 12, 2026',
        description: 'An ultra-close macro shot of modern computer hardware illuminating the microscopic complexity of processing chips.'
    },
    {
        id: 'img-15',
        src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000',
        title: 'Golden Sands',
        category: 'Ocean',
        photographer: 'Maria Silva',
        views: '210.4K',
        camera: 'DJI Mavic 3 Pro',
        lens: 'Hasselblad 24mm f/2.8',
        resolution: '5280 x 3956',
        date: 'Sep 01, 2026',
        description: 'An aerial drone shot of crystal-clear turquoise waters gently washing over pristine golden beach sands.'
    },
    {
        id: 'img-16',
        src: 'https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?auto=format&fit=crop&q=80&w=1000',
        title: 'Neon Nights',
        category: 'Architecture',
        photographer: 'Kenji Sato',
        views: '345.1K',
        camera: 'Sony A7S III',
        lens: 'Sony FE 35mm f/1.4 GM',
        resolution: '4240 x 2832',
        date: 'Sep 15, 2026',
        description: 'A cyberpunk-inspired night photograph of vertical Tokyo architecture bathed in colorful neon light reflections.'
    },
    {
        id: 'img-17',
        src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000',
        title: 'Healthy Harvest',
        category: 'Food',
        photographer: 'Anna Kim',
        views: '92.3K',
        camera: 'Fujifilm X-T5',
        lens: 'XF 80mm f/2.8 R LM OIS WR Macro',
        resolution: '7728 x 5152',
        date: 'Oct 03, 2026',
        description: 'A vibrant top-down composition of a nourishing superfood bowl, featuring rich textures and fresh organic ingredients.'
    },
    {
        id: 'img-18',
        src: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&q=80&w=1000',
        title: 'Golden Retriever Pup',
        category: 'Wildlife',
        photographer: 'Sarah Jenkins',
        views: '412.8K',
        camera: 'Canon EOS R6',
        lens: 'Canon RF 85mm f/1.2L USM',
        resolution: '5472 x 3648',
        date: 'Oct 18, 2026',
        description: 'An adorable, heartwarming portrait of a golden retriever puppy looking directly into the lens with perfect catchlights.'
    },
    {
        id: 'img-19',
        src: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1000',
        title: 'Parisian Streets',
        category: 'Travel',
        photographer: 'Louis Cartier',
        views: '275.4K',
        camera: 'Leica M11',
        lens: 'Summicron-M 35mm f/2 ASPH',
        resolution: '8368 x 5584',
        date: 'Nov 12, 2026',
        description: 'A romantic evening stroll through the cobblestone streets of Paris, with the Eiffel Tower glowing softly in the background.'
    },
    {
        id: 'img-20',
        src: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=1000',
        title: 'Milky Way Galaxy',
        category: 'Space',
        photographer: 'Dr. Michael Chang',
        views: '589.2K',
        camera: 'Sony A7S III',
        lens: 'Sony FE 14mm f/1.8 GM',
        resolution: '4240 x 2832',
        date: 'Dec 05, 2026',
        description: 'A breathtaking wide-angle astrophotography shot revealing the dense, glowing core of the Milky Way galaxy.'
    },
    {
        id: 'img-21',
        src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000',
        title: 'Enchanted Forest',
        category: 'Nature',
        photographer: 'Emma Wood',
        views: '198.7K',
        camera: 'Nikon Z7 II',
        lens: 'Nikkor Z 24-70mm f/2.8 S',
        resolution: '8256 x 5504',
        date: 'Jan 22, 2027',
        description: 'Sunlight piercing through the thick canopy of an ancient redwood forest, illuminating the vibrant green ferns below.'
    },
    {
        id: 'img-22',
        src: 'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?auto=format&fit=crop&q=80&w=1000',
        title: 'Hypercar Dynamics',
        category: 'Cars',
        photographer: 'Marcus Vance',
        views: '315.6K',
        camera: 'Fujifilm GFX 100S',
        lens: 'GF 110mm f/2 R LM WR',
        resolution: '11648 x 8736',
        date: 'Feb 14, 2027',
        description: 'A sleek, aerodynamic hypercar captured in a state-of-the-art studio setting with dramatic, low-key lighting.'
    },
    {
        id: 'img-23',
        src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000',
        title: 'Liquid Gold',
        category: 'Abstract',
        photographer: 'Nina Simmons',
        views: '142.9K',
        camera: 'Phase One XF IQ4',
        lens: 'Schneider Kreuznach 120mm LS Macro',
        resolution: '14204 x 10652',
        date: 'Mar 08, 2027',
        description: 'A mesmerizing abstract macro shot of flowing golden metallic liquid, creating smooth, undulating curves and reflections.'
    },
    {
        id: 'img-24',
        src: 'https://images.unsplash.com/photo-1495904786722-d2b5a19a8535?auto=format&fit=crop&q=80&w=1000',
        title: 'Geometric Facade',
        category: 'Architecture',
        photographer: 'Omar Al-Fayed',
        views: '228.3K',
        camera: 'Hasselblad X2D 100C',
        lens: 'XCD 21mm f/4',
        resolution: '11656 x 8742',
        date: 'Apr 19, 2027',
        description: 'A striking minimalist composition focusing on the sharp, repeating geometric patterns of a modern skyscraper.'
    },
    {
        id: 'img-25',
        src: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=1000',
        title: 'Gourmet Pasta',
        category: 'Food',
        photographer: 'Chef Julian',
        views: '176.5K',
        camera: 'Canon EOS R3',
        lens: 'Canon RF 50mm f/1.2L',
        resolution: '6000 x 4000',
        date: 'May 30, 2027',
        description: 'A mouth-watering close-up of handmade artisanal pasta, perfectly coated in a rich, vibrant tomato basil sauce.'
    },
    {
        id: 'img-26',
        src: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?auto=format&fit=crop&q=80&w=1000',
        title: 'Desert Dunes',
        category: 'Travel',
        photographer: 'Sam Carter',
        views: '201.2K',
        camera: 'Sony A7C',
        lens: 'Sony FE 70-200mm f/2.8 GM OSS II',
        resolution: '6000 x 4000',
        date: 'Jun 15, 2027',
        description: 'Vast, sweeping sand dunes captured at sunset, creating sharp contrasts between the warm, glowing ridges and deep shadows.'
    },
    {
        id: 'img-27',
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=1000',
        title: 'Mountain Lake',
        category: 'Nature',
        photographer: 'Emma Wilson',
        views: '165.7K',
        camera: 'Canon EOS R6',
        lens: 'RF 24-105mm f/4L',
        resolution: '6000 x 4000',
        date: 'Jul 10, 2027',
        description: 'Crystal-clear mountain lake reflecting snow-covered peaks under a bright blue sky.'
    },
    {
        id: 'img-28',
        src: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&q=80&w=1000',
        title: 'Modern City',
        category: 'Architecture',
        photographer: 'Daniel Lee',
        views: '190.4K',
        camera: 'Nikon Z8',
        lens: '24-70mm f/2.8',
        resolution: '8256 x 5504',
        date: 'Aug 02, 2027',
        description: 'A futuristic skyline featuring illuminated skyscrapers at twilight.'
    },
    {
        id: 'img-29',
        src: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=1000',
        title: 'Ocean Waves',
        category: 'Ocean',
        photographer: 'Sophia Brown',
        views: '142.8K',
        camera: 'Sony A7 IV',
        lens: '16-35mm f/2.8 GM',
        resolution: '7008 x 4672',
        date: 'Sep 08, 2027',
        description: 'Powerful ocean waves crashing against rugged coastal rocks.'
    },
    {
        id: 'img-30',
        src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=1000',
        title: 'Forest Path',
        category: 'Nature',
        photographer: 'Olivia Green',
        views: '156.3K',
        camera: 'Canon EOS R5',
        lens: '24-70mm f/2.8',
        resolution: '8192 x 5464',
        date: 'Oct 12, 2027',
        description: 'A peaceful trail surrounded by lush green trees in a dense forest.'
    },
    {
        id: 'img-31',
        src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000',
        title: 'Golden Sunset',
        category: 'Travel',
        photographer: 'Liam Scott',
        views: '178.9K',
        camera: 'Sony A1',
        lens: '24-70mm GM II',
        resolution: '8640 x 5760',
        date: 'Nov 20, 2027',
        description: 'Golden sunlight spreading across rolling hills during sunset.'
    },
    {
        id: 'img-32',
        src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000',
        title: 'Autumn Forest',
        category: 'Nature',
        photographer: 'Noah Adams',
        views: '133.1K',
        camera: 'Fujifilm X-T5',
        lens: 'XF 16-55mm',
        resolution: '6240 x 4160',
        date: 'Dec 05, 2027',
        description: 'Colorful autumn leaves covering the forest floor with warm tones.'
    },
    {
        id: 'img-33',
        src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1000',
        title: 'Snow Mountains',
        category: 'Mountains',
        photographer: 'Isabella King',
        views: '210.7K',
        camera: 'Nikon D850',
        lens: '70-200mm f/2.8',
        resolution: '8256 x 5504',
        date: 'Jan 18, 2028',
        description: 'Snow-covered mountain peaks standing tall beneath a dramatic sky.'
    },
    {
        id: 'img-34',
        src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&q=80&w=1000',
        title: 'Luxury Sports Car',
        category: 'Cars',
        photographer: 'Lucas White',
        views: '245.6K',
        camera: 'Canon EOS R3',
        lens: '85mm f/1.2',
        resolution: '6000 x 4000',
        date: 'Feb 11, 2028',
        description: 'A premium sports car showcased with cinematic lighting.'
    },
    {
        id: 'img-35',
        src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000',
        title: 'Tropical Beach',
        category: 'Travel',
        photographer: 'Grace Walker',
        views: '188.5K',
        camera: 'Sony A7R V',
        lens: '20mm f/1.8 G',
        resolution: '9504 x 6336',
        date: 'Mar 07, 2028',
        description: 'White sandy beach with turquoise waters and swaying palm trees.'
    },
    {
        id: 'img-36',
        src: 'https://images.unsplash.com/photo-1516117172878-fd2c41f4a759?auto=format&fit=crop&q=80&w=1000',
        title: 'Galaxy Night',
        category: 'Space',
        photographer: 'Ethan Brooks',
        views: '275.4K',
        camera: 'Sony A7S III',
        lens: '14mm f/1.8 GM',
        resolution: '4240 x 2832',
        date: 'Apr 22, 2028',
        description: 'A breathtaking Milky Way stretching across the clear night sky.'
    },
    {
        id: 'img-37',
        src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000',
        title: 'Majestic Peaks',
        category: 'Mountains',
        photographer: 'James Miller',
        views: '224.8K',
        camera: 'Sony A7R V',
        lens: '24-70mm f/2.8 GM II',
        resolution: '9504 x 6336',
        date: 'May 12, 2028',
        description: 'Towering mountain peaks glowing under the golden light of sunrise.'
    },
    {
        id: 'img-38',
        src: 'https://images.unsplash.com/photo-1465189684280-6a8fa9b19a7a?auto=format&fit=crop&q=80&w=1000',
        title: 'Alpine Valley',
        category: 'Mountains',
        photographer: 'Olivia Carter',
        views: '189.5K',
        camera: 'Canon EOS R5',
        lens: 'RF 15-35mm f/2.8L',
        resolution: '8192 x 5464',
        date: 'May 18, 2028',
        description: 'A lush alpine valley surrounded by towering snow-covered mountains.'
    },
    {
        id: 'img-39',
        src: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&q=80&w=1000',
        title: 'Frozen Summit',
        category: 'Mountains',
        photographer: 'Daniel Smith',
        views: '198.1K',
        camera: 'Nikon Z9',
        lens: '70-200mm f/2.8',
        resolution: '8256 x 5504',
        date: 'Jun 03, 2028',
        description: 'A breathtaking frozen summit beneath dramatic winter clouds.'
    },
    {
        id: 'img-40',
        src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000',
        title: 'Pine Mountain Trail',
        category: 'Mountains',
        photographer: 'Emily Wilson',
        views: '173.4K',
        camera: 'Sony A7 IV',
        lens: '20mm f/1.8 G',
        resolution: '7008 x 4672',
        date: 'Jun 14, 2028',
        description: 'A peaceful hiking trail winding through towering pine forests.'
    },
    {
        id: 'img-41',
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=1000',
        title: 'Mirror Lake Peaks',
        category: 'Mountains',
        photographer: 'Sophia Turner',
        views: '207.6K',
        camera: 'Canon EOS R6',
        lens: '24-105mm f/4L',
        resolution: '6000 x 4000',
        date: 'Jun 27, 2028',
        description: 'Snow-capped mountains perfectly reflected in a crystal-clear alpine lake.'
    },
    {
        id: 'img-42',
        src: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=1000',
        title: 'Cloudy Highlands',
        category: 'Mountains',
        photographer: 'Noah Green',
        views: '182.2K',
        camera: 'Fujifilm X-H2',
        lens: '16-55mm f/2.8',
        resolution: '6240 x 4160',
        date: 'Jul 06, 2028',
        description: 'Low clouds drifting through dramatic mountain ridges at dawn.'
    },
    {
        id: 'img-43',
        src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1000',
        title: 'Mountain Sunrise',
        category: 'Mountains',
        photographer: 'Benjamin Clark',
        views: '240.9K',
        camera: 'Sony A1',
        lens: '16-35mm GM',
        resolution: '8640 x 5760',
        date: 'Jul 20, 2028',
        description: 'Warm sunlight illuminating rugged mountain peaks during sunrise.'
    },
    {
        id: 'img-44',
        src: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&q=80&w=1000',
        title: 'Rocky Ridge',
        category: 'Mountains',
        photographer: 'Charlotte Adams',
        views: '176.8K',
        camera: 'Nikon D850',
        lens: '24-120mm f/4',
        resolution: '8256 x 5504',
        date: 'Aug 04, 2028',
        description: 'Jagged rocky cliffs rising high above the surrounding valleys.'
    },
    {
        id: 'img-45',
        src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=1000',
        title: 'Emerald Hills',
        category: 'Mountains',
        photographer: 'Grace Anderson',
        views: '194.7K',
        camera: 'Canon EOS R3',
        lens: '28-70mm f/2L',
        resolution: '6000 x 4000',
        date: 'Aug 19, 2028',
        description: 'Rolling green mountain hills stretching endlessly beneath a bright sky.'
    },
    {
        id: 'img-46',
        src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000',
        title: 'Golden Mountain Pass',
        category: 'Mountains',
        photographer: 'Henry Brooks',
        views: '258.3K',
        camera: 'Sony A7C II',
        lens: '24-70mm f/2.8',
        resolution: '6000 x 4000',
        date: 'Sep 01, 2028',
        description: 'Golden evening light spilling across a scenic mountain pass.'
    },
    {
        id: 'img-47',
        src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1000',
        title: 'Green Valley',
        category: 'Nature',
        photographer: 'Emma Davis',
        views: '231.4K',
        camera: 'Sony A7 IV',
        lens: '24-70mm f/2.8 GM II',
        resolution: '7008 x 4672',
        date: 'Sep 10, 2028',
        description: 'A lush green valley stretching beneath dramatic mountain ranges.'
    },
    {
        id: 'img-48',
        src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&q=80&w=1000',
        title: 'Golden Forest',
        category: 'Nature',
        photographer: 'Liam Walker',
        views: '194.2K',
        camera: 'Canon EOS R5',
        lens: 'RF 24-105mm f/4L',
        resolution: '8192 x 5464',
        date: 'Sep 18, 2028',
        description: 'Golden sunlight filtering through a peaceful forest canopy.'
    },
    {
        id: 'img-49',
        src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1000',
        title: 'Forest Morning',
        category: 'Nature',
        photographer: 'Sophia Green',
        views: '186.8K',
        camera: 'Nikon Z8',
        lens: '24-120mm f/4',
        resolution: '8256 x 5504',
        date: 'Oct 02, 2028',
        description: 'Morning sunlight shining through tall trees in a quiet forest.'
    },
    {
        id: 'img-50',
        src: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=80&w=1000',
        title: 'Hidden Waterfall',
        category: 'Nature',
        photographer: 'Daniel Cooper',
        views: '274.9K',
        camera: 'Sony A1',
        lens: '16-35mm GM',
        resolution: '8640 x 5760',
        date: 'Oct 15, 2028',
        description: 'A beautiful hidden waterfall surrounded by dense green forest.'
    },
    {
        id: 'img-51',
        src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000',
        title: 'Peaceful Lake',
        category: 'Nature',
        photographer: 'Olivia White',
        views: '221.5K',
        camera: 'Canon EOS R6',
        lens: '15-35mm f/2.8',
        resolution: '6000 x 4000',
        date: 'Nov 01, 2028',
        description: 'A calm lake reflecting trees and clouds during sunrise.'
    },
    {
        id: 'img-52',
        src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=1000',
        title: 'Autumn Path',
        category: 'Nature',
        photographer: 'Benjamin Scott',
        views: '167.4K',
        camera: 'Fujifilm X-T5',
        lens: 'XF 16-55mm',
        resolution: '6240 x 4160',
        date: 'Nov 11, 2028',
        description: 'A colorful autumn pathway covered with vibrant orange leaves.'
    },
    {
        id: 'img-53',
        src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1000',
        title: 'Misty Hills',
        category: 'Nature',
        photographer: 'James Hall',
        views: '208.1K',
        camera: 'Sony A7R V',
        lens: '70-200mm GM II',
        resolution: '9504 x 6336',
        date: 'Nov 28, 2028',
        description: 'Morning mist rolling gently across lush green hills.'
    },
    {
        id: 'img-54',
        src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000',
        title: 'Deep Woods',
        category: 'Nature',
        photographer: 'Grace Mitchell',
        views: '159.3K',
        camera: 'Nikon D850',
        lens: '24-70mm f/2.8',
        resolution: '8256 x 5504',
        date: 'Dec 07, 2028',
        description: 'A peaceful woodland with tall trees and soft sunlight.'
    },
    {
        id: 'img-55',
        src: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=1000',
        title: 'Flower Meadow',
        category: 'Nature',
        photographer: 'Emily Carter',
        views: '182.6K',
        camera: 'Canon EOS R3',
        lens: '85mm f/1.2',
        resolution: '6000 x 4000',
        date: 'Dec 18, 2028',
        description: 'A colorful meadow filled with blooming wildflowers under blue skies.'
    },
    {
        id: 'img-56',
        src: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&q=80&w=1000',
        title: 'River in the Forest',
        category: 'Nature',
        photographer: 'Noah Turner',
        views: '213.7K',
        camera: 'Sony A7C II',
        lens: '20mm f/1.8 G',
        resolution: '6000 x 4000',
        date: 'Jan 05, 2029',
        description: 'A crystal-clear river flowing peacefully through a dense green forest.'
    },
    {
        id: 'img-57',
        src: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&q=80&w=1000',
        title: 'Majestic Lion',
        category: 'Wildlife',
        photographer: 'Daniel Brooks',
        views: '312.8K',
        camera: 'Canon EOS R5',
        lens: 'RF 100-500mm f/4.5-7.1L',
        resolution: '8192 x 5464',
        date: 'Jan 18, 2029',
        description: 'A powerful lion resting in the golden grasslands during sunset.'
    },
    {
        id: 'img-58',
        src: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&q=80&w=1000',
        title: 'Curious Elephant',
        category: 'Wildlife',
        photographer: 'Emma Carter',
        views: '285.4K',
        camera: 'Sony A1',
        lens: '200-600mm G OSS',
        resolution: '8640 x 5760',
        date: 'Jan 27, 2029',
        description: 'A magnificent elephant walking gracefully through the African savannah.'
    },
    {
        id: 'img-59',
        src: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=1000',
        title: 'Snow Leopard',
        category: 'Wildlife',
        photographer: 'Oliver Smith',
        views: '341.6K',
        camera: 'Nikon Z9',
        lens: '180-400mm f/4',
        resolution: '8256 x 5504',
        date: 'Feb 08, 2029',
        description: 'A rare snow leopard carefully navigating rocky mountain terrain.'
    },
    {
        id: 'img-60',
        src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQadb6phhdjwo1K-nazfio_qCKR8Zg873R-XQJu6cxiGg&s=10',
        title: 'Colorful Parrot',
        category: 'Wildlife',
        photographer: 'Sophia Wilson',
        views: '198.7K',
        camera: 'Canon EOS R6',
        lens: 'RF 70-200mm f/2.8L',
        resolution: '6000 x 4000',
        date: 'Feb 19, 2029',
        description: 'A vibrant tropical parrot perched on a rainforest branch.'
    },
    {
        id: 'img-61',
        src: 'https://images.unsplash.com/photo-1516934024742-b461fba47600?auto=format&fit=crop&q=80&w=1000',
        title: 'Running Cheetah',
        category: 'Wildlife',
        photographer: 'James Walker',
        views: '367.1K',
        camera: 'Sony A9 II',
        lens: '400mm f/2.8 GM',
        resolution: '6000 x 4000',
        date: 'Mar 04, 2029',
        description: 'The fastest land animal sprinting across the open plains.'
    },
    {
        id: 'img-62',
        src: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&q=80&w=1000',
        title: 'Brown Bear',
        category: 'Wildlife',
        photographer: 'Lucas Martin',
        views: '221.9K',
        camera: 'Nikon D850',
        lens: '300mm f/2.8',
        resolution: '8256 x 5504',
        date: 'Mar 15, 2029',
        description: 'A massive brown bear standing beside a river in the wilderness.'
    },
    {
        id: 'img-63',
        src: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&q=80&w=1000',
        title: 'Wild Deer',
        category: 'Wildlife',
        photographer: 'Grace Anderson',
        views: '187.5K',
        camera: 'Fujifilm X-H2',
        lens: '100-400mm',
        resolution: '6240 x 4160',
        date: 'Apr 02, 2029',
        description: 'A graceful deer standing quietly in a misty forest.'
    },
    {
        id: 'img-64',
        src: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&q=80&w=1000',
        title: 'Bald Eagle',
        category: 'Wildlife',
        photographer: 'Benjamin Hall',
        views: '278.4K',
        camera: 'Sony A7R V',
        lens: '600mm f/4 GM',
        resolution: '9504 x 6336',
        date: 'Apr 14, 2029',
        description: 'A majestic bald eagle soaring high above the mountains.'
    },
    {
        id: 'img-65',
        src: 'https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&q=80&w=1000',
        title: 'Playful Fox',
        category: 'Wildlife',
        photographer: 'Charlotte Green',
        views: '209.3K',
        camera: 'Canon EOS R3',
        lens: 'RF 100-500mm',
        resolution: '6000 x 4000',
        date: 'Apr 29, 2029',
        description: 'A red fox exploring the forest during the golden hour.'
    },
    {
        id: 'img-66',
        src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMvQr9DE3sNqk8Q6Pt4IUEMNcQH_H6i5l6p-rna_YfDA&s=10',
        title: 'Tropical Toucan',
        category: 'Wildlife',
        photographer: 'Henry Cooper',
        views: '195.8K',
        camera: 'Sony A7 IV',
        lens: '70-200mm f/2.8 GM II',
        resolution: '7008 x 4672',
        date: 'May 11, 2029',
        description: 'A colorful toucan resting among the lush rainforest canopy.'
    },
    {
        id: 'img-67',
        src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000',
        title: 'AI Circuit Board',
        category: 'Technology',
        photographer: 'Alex Johnson',
        views: '298.4K',
        camera: 'Canon EOS R5',
        lens: 'RF 100mm Macro',
        resolution: '8192 x 5464',
        date: 'May 18, 2029',
        description: 'A close-up of an advanced artificial intelligence circuit board with glowing components.'
    },
    {
        id: 'img-68',
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000',
        title: 'Programming Workspace',
        category: 'Technology',
        photographer: 'Sophia Miller',
        views: '245.1K',
        camera: 'Sony A7 IV',
        lens: '35mm f/1.4 GM',
        resolution: '7008 x 4672',
        date: 'Jun 02, 2029',
        description: 'A modern software developer workspace with multiple monitors and clean desk setup.'
    },
    {
        id: 'img-69',
        src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000',
        title: 'Software Development',
        category: 'Technology',
        photographer: 'Emma Wilson',
        views: '322.7K',
        camera: 'Nikon Z8',
        lens: '24-70mm f/2.8',
        resolution: '8256 x 5504',
        date: 'Jun 15, 2029',
        description: 'Coding on a modern workstation with multiple screens displaying source code.'
    },
    {
        id: 'img-70',
        src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1000',
        title: 'Tech Collaboration',
        category: 'Technology',
        photographer: 'Daniel Brown',
        views: '201.8K',
        camera: 'Canon EOS R6',
        lens: 'RF 24-70mm',
        resolution: '6000 x 4000',
        date: 'Jun 28, 2029',
        description: 'A team of developers collaborating on innovative software solutions.'
    },
    {
        id: 'img-71',
        src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000',
        title: 'Laptop Coding',
        category: 'Technology',
        photographer: 'Michael Scott',
        views: '286.3K',
        camera: 'Sony A7R V',
        lens: '50mm f/1.4',
        resolution: '9504 x 6336',
        date: 'Jul 09, 2029',
        description: 'Programming on a laptop in a modern workspace with elegant lighting.'
    },
    {
        id: 'img-72',
        src: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1000',
        title: 'Artificial Intelligence',
        category: 'Technology',
        photographer: 'Olivia Davis',
        views: '341.2K',
        camera: 'Sony A1',
        lens: '85mm f/1.8',
        resolution: '8640 x 5760',
        date: 'Jul 20, 2029',
        description: 'A futuristic AI robot representing the next generation of intelligent systems.'
    },
    {
        id: 'img-73',
        src: 'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&q=80&w=1000',
        title: 'Computer Hardware',
        category: 'Technology',
        photographer: 'James Carter',
        views: '176.5K',
        camera: 'Canon EOS R3',
        lens: 'RF 100mm Macro',
        resolution: '6000 x 4000',
        date: 'Aug 03, 2029',
        description: 'Detailed view of advanced computer hardware and electronic components.'
    },
    {
        id: 'img-74',
        src: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=1000',
        title: 'Cyber Security',
        category: 'Technology',
        photographer: 'Benjamin Hall',
        views: '312.6K',
        camera: 'Nikon D850',
        lens: '50mm f/1.8',
        resolution: '8256 x 5504',
        date: 'Aug 14, 2029',
        description: 'Digital security concept with glowing code and cybersecurity visualization.'
    },
    {
        id: 'img-75',
        src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000',
        title: 'Data Center',
        category: 'Technology',
        photographer: 'Grace Walker',
        views: '258.9K',
        camera: 'Sony A7C II',
        lens: '24-70mm',
        resolution: '6000 x 4000',
        date: 'Sep 01, 2029',
        description: 'Rows of high-performance servers powering cloud computing infrastructure.'
    },
    {
        id: 'img-76',
        src: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=1000',
        title: 'Modern Laptop',
        category: 'Technology',
        photographer: 'Henry Adams',
        views: '219.4K',
        camera: 'Fujifilm X-T5',
        lens: '35mm f/2',
        resolution: '6240 x 4160',
        date: 'Sep 18, 2029',
        description: 'A sleek modern laptop on a clean minimalist workspace designed for productivity.'
    },
    {
        id: 'img-77',
        src: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&q=80&w=1000',
        title: 'Modern Skyscraper',
        category: 'Architecture',
        photographer: 'Ethan Brooks',
        views: '245.8K',
        camera: 'Sony A7R V',
        lens: '16-35mm f/2.8 GM',
        resolution: '9504 x 6336',
        date: 'Oct 02, 2029',
        description: 'A stunning glass skyscraper reflecting the evening skyline.'
    },
    {
        id: 'img-78',
        src: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&q=80&w=1000',
        title: 'City Skyline',
        category: 'Architecture',
        photographer: 'Olivia Carter',
        views: '278.3K',
        camera: 'Canon EOS R5',
        lens: 'RF 24-70mm f/2.8L',
        resolution: '8192 x 5464',
        date: 'Oct 10, 2029',
        description: 'An illuminated skyline showcasing modern urban architecture.'
    },
    {
        id: 'img-79',
        src: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&q=80&w=1000',
        title: 'Luxury Tower',
        category: 'Architecture',
        photographer: 'Daniel Smith',
        views: '231.4K',
        camera: 'Nikon Z8',
        lens: '24-120mm f/4',
        resolution: '8256 x 5504',
        date: 'Oct 18, 2029',
        description: 'A luxurious high-rise tower featuring contemporary architectural design.'
    },
    {
        id: 'img-80',
        src: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&q=80&w=1000',
        title: 'Urban Night',
        category: 'Architecture',
        photographer: 'Emma Wilson',
        views: '312.9K',
        camera: 'Sony A1',
        lens: '24-70mm GM II',
        resolution: '8640 x 5760',
        date: 'Nov 01, 2029',
        description: 'A vibrant city illuminated with lights after sunset.'
    },
    {
        id: 'img-81',
        src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000',
        title: 'Glass Building',
        category: 'Architecture',
        photographer: 'James Hall',
        views: '196.7K',
        camera: 'Canon EOS R6',
        lens: 'RF 15-35mm',
        resolution: '6000 x 4000',
        date: 'Nov 12, 2029',
        description: 'A modern office building with elegant glass architecture.'
    },
    {
        id: 'img-82',
        src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1000',
        title: 'Business District',
        category: 'Architecture',
        photographer: 'Sophia Green',
        views: '284.5K',
        camera: 'Sony A7 IV',
        lens: '20mm f/1.8 G',
        resolution: '7008 x 4672',
        date: 'Nov 25, 2029',
        description: 'A bustling financial district with iconic office towers.'
    },
    {
        id: 'img-83',
        src: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&q=80&w=1000',
        title: 'Historic Castle',
        category: 'Architecture',
        photographer: 'Benjamin Clark',
        views: '223.1K',
        camera: 'Nikon D850',
        lens: '70-200mm f/2.8',
        resolution: '8256 x 5504',
        date: 'Dec 06, 2029',
        description: 'A centuries-old castle surrounded by beautiful landscapes.'
    },
    {
        id: 'img-84',
        src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1000',
        title: 'Modern Bridge',
        category: 'Architecture',
        photographer: 'Charlotte Adams',
        views: '248.2K',
        camera: 'Sony A7C II',
        lens: '24-70mm f/2.8',
        resolution: '6000 x 4000',
        date: 'Dec 18, 2029',
        description: 'A beautifully designed bridge connecting two vibrant city districts.'
    },
    {
        id: 'img-85',
        src: 'https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&q=80&w=1000',
        title: 'Ancient Temple',
        category: 'Architecture',
        photographer: 'Grace Walker',
        views: '214.6K',
        camera: 'Canon EOS R3',
        lens: 'RF 24-105mm',
        resolution: '6000 x 4000',
        date: 'Jan 08, 2030',
        description: 'An ancient temple showcasing timeless architectural craftsmanship.'
    },
    {
        id: 'img-86',
        src: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1000',
        title: 'Luxury Interior',
        category: 'Architecture',
        photographer: 'Henry Cooper',
        views: '267.9K',
        camera: 'Sony A7R IV',
        lens: '16-35mm GM',
        resolution: '9504 x 6336',
        date: 'Jan 20, 2030',
        description: 'A premium interior with elegant lighting and minimalist architecture.'
    },
    {
        id: 'img-87',
        src: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=1000',
        title: 'Milky Way Galaxy',
        category: 'Space',
        photographer: 'Ethan Carter',
        views: '412.8K',
        camera: 'Sony A7S III',
        lens: '14mm f/1.8 GM',
        resolution: '4240 x 2832',
        date: 'May 14, 2026',
        description: 'A breathtaking view of the Milky Way stretching across the crystal-clear night sky.'
    },
    {
        id: 'img-88',
        src: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&q=80&w=1000',
        title: 'Starry Universe',
        category: 'Space',
        photographer: 'Sophia Adams',
        views: '389.5K',
        camera: 'Canon EOS Ra',
        lens: '15-35mm f/2.8',
        resolution: '6720 x 4480',
        date: 'June 02, 2026',
        description: 'Thousands of stars shining brightly across the deep universe.'
    },
    {
        id: 'img-89',
        src: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=1000',
        title: 'Galaxy Horizon',
        category: 'Space',
        photographer: 'Daniel Brooks',
        views: '456.1K',
        camera: 'Nikon Z9',
        lens: '20mm f/1.8',
        resolution: '8256 x 5504',
        date: 'June 18, 2026',
        description: 'A colorful galaxy rising above the horizon during a peaceful night.'
    },
    {
        id: 'img-90',
        src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000',
        title: 'Earth From Space',
        category: 'Space',
        photographer: 'Emma Wilson',
        views: '528.7K',
        camera: 'NASA Archive',
        lens: 'Orbital Camera',
        resolution: '8000 x 4500',
        date: 'July 01, 2026',
        description: 'A spectacular view of Earth captured from orbit, revealing oceans, clouds, and continents.'
    },
    {
        id: 'img-91',
        src: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&q=80&w=1000',
        title: 'Moonlight Sky',
        category: 'Space',
        photographer: 'Olivia Green',
        views: '267.4K',
        camera: 'Sony A1',
        lens: '400mm f/2.8',
        resolution: '8640 x 5760',
        date: 'July 15, 2026',
        description: 'A bright full moon illuminating the calm night sky.'
    },
    {
        id: 'img-92',
        src: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&q=80&w=1000',
        title: 'Cosmic Nebula',
        category: 'Space',
        photographer: 'James Hall',
        views: '374.2K',
        camera: 'Canon EOS Ra',
        lens: '200mm Telescope',
        resolution: '6000 x 4000',
        date: 'August 03, 2026',
        description: 'A colorful nebula glowing with vibrant shades of blue, red, and purple.'
    },
    {
        id: 'img-93',
        src: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&q=80&w=1000',
        title: 'Night Sky Stars',
        category: 'Space',
        photographer: 'Benjamin Clark',
        views: '309.8K',
        camera: 'Fujifilm GFX100',
        lens: '23mm f/4',
        resolution: '11648 x 8736',
        date: 'August 20, 2026',
        description: 'Millions of stars sparkling across the clear night sky over distant mountains.'
    },
    {
        id: 'img-94',
        src: 'https://images.unsplash.com/photo-1462332420958-a05d1e002413?auto=format&fit=crop&q=80&w=1000',
        title: 'Deep Space',
        category: 'Space',
        photographer: 'Henry Walker',
        views: '441.5K',
        camera: 'Space Observatory',
        lens: 'Deep Space Telescope',
        resolution: '9000 x 6000',
        date: 'September 05, 2026',
        description: 'An incredible deep-space scene filled with galaxies and cosmic dust.'
    },
    {
        id: 'img-95',
        src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4d7aGXZ05nS8WGhgcuEosu-M6w_ZOZ4X_Kok1kgIEfQ&s=10',
        title: 'Northern Lights',
        category: 'Space',
        photographer: 'Grace Mitchell',
        views: '357.6K',
        camera: 'Sony A7R V',
        lens: '16-35mm f/2.8',
        resolution: '9504 x 6336',
        date: 'September 22, 2026',
        description: 'Beautiful aurora lights dancing across the Arctic night sky.'
    },
    {
        id: 'img-96',
        src: 'https://images.unsplash.com/photo-1462331321792-cc44368b8894?auto=format&fit=crop&q=80&w=1000',
        title: 'Astronomical Wonder',
        category: 'Space',
        photographer: 'Lucas Brown',
        views: '486.9K',
        camera: 'Canon EOS R5',
        lens: '14mm f/2.8',
        resolution: '8192 x 5464',
        date: 'October 10, 2026',
        description: 'A mesmerizing view of stars and galaxies revealing the vastness of the universe.'
    },
    {
        id: 'img-97',
        src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
        title: 'Crystal Blue Ocean',
        category: 'Ocean',
        photographer: 'Emma Wilson',
        views: '245.8K',
        camera: 'Sony A7R V',
        lens: '16-35mm f/2.8 GM',
        resolution: '9504 x 6336',
        date: 'May 12, 2026',
        description: 'Crystal-clear turquoise ocean beneath a bright summer sky.'
    },
    {
        id: 'img-98',
        src: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?auto=format&fit=crop&w=1000&q=80',
        title: 'Ocean Sunset',
        category: 'Ocean',
        photographer: 'Daniel Brooks',
        views: '231.2K',
        camera: 'Canon EOS R5',
        lens: '24-70mm f/2.8L',
        resolution: '8192 x 5464',
        date: 'May 24, 2026',
        description: 'Golden sunset reflecting beautifully across the ocean.'
    },
    {
        id: 'img-99',
        src: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1000&q=80',
        title: 'Rocky Coast',
        category: 'Ocean',
        photographer: 'Sophia Carter',
        views: '198.5K',
        camera: 'Nikon Z8',
        lens: '70-200mm',
        resolution: '8256 x 5504',
        date: 'June 03, 2026',
        description: 'Powerful waves crashing against rocky cliffs.'
    },
    {
        id: 'img-100',
        src: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=80',
        title: 'Sea Waves',
        category: 'Ocean',
        photographer: 'Lucas Green',
        views: '289.4K',
        camera: 'Sony A1',
        lens: '24-70mm GM II',
        resolution: '8640 x 5760',
        date: 'June 18, 2026',
        description: 'Large ocean waves rolling towards the shore.'
    },
    {
        id: 'img-101',
        src: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1000&q=80',
        title: 'Blue Sea',
        category: 'Ocean',
        photographer: 'Grace Walker',
        views: '312.7K',
        camera: 'Canon EOS R6',
        lens: '15-35mm f/2.8',
        resolution: '6000 x 4000',
        date: 'July 04, 2026',
        description: 'Deep blue sea stretching endlessly to the horizon.'
    },
    {
        id: 'img-102',
        src: 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1000&q=80',
        title: 'Island Escape',
        category: 'Ocean',
        photographer: 'Olivia White',
        views: '354.1K',
        camera: 'Sony A7 IV',
        lens: '20mm f/1.8 G',
        resolution: '7008 x 4672',
        date: 'July 16, 2026',
        description: 'A tropical island surrounded by turquoise waters.'
    },
    {
        id: 'img-103',
        src: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=80',
        title: 'Morning Ocean',
        category: 'Ocean',
        photographer: 'Benjamin Hall',
        views: '176.9K',
        camera: 'Fujifilm X-T5',
        lens: '16-55mm f/2.8',
        resolution: '6240 x 4160',
        date: 'August 02, 2026',
        description: 'A peaceful morning view over the calm ocean.'
    },
    {
        id: 'img-104',
        src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
        title: 'Tropical Beach',
        category: 'Ocean',
        photographer: 'James Cooper',
        views: '268.4K',
        camera: 'Sony A7C II',
        lens: '24-70mm',
        resolution: '6000 x 4000',
        date: 'August 20, 2026',
        description: 'White sandy beach with crystal-clear tropical waters.'
    },
    {
        id: 'img-105',
        src: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?auto=format&fit=crop&w=1000&q=80',
        title: 'Ocean Paradise',
        category: 'Ocean',
        photographer: 'Charlotte Adams',
        views: '284.2K',
        camera: 'Canon EOS R3',
        lens: '24-105mm',
        resolution: '6000 x 4000',
        date: 'September 08, 2026',
        description: 'Beautiful ocean scenery with golden sunlight and calm waves.'
    },
    {
        id: 'img-106',
        src: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1000&q=80',
        title: 'Ocean Cliff',
        category: 'Ocean',
        photographer: 'Henry Brooks',
        views: '224.8K',
        camera: 'Sony A7R IV',
        lens: '16-35mm GM',
        resolution: '9504 x 6336',
        date: 'September 22, 2026',
        description: 'Magnificent ocean cliffs overlooking endless blue water.'
    },
    {
        id: 'img-107',
        src: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80',
        title: 'Luxury Sports Car',
        category: 'Cars',
        photographer: 'James Carter',
        views: '312.5K',
        camera: 'Sony A7R V',
        lens: '24-70mm f/2.8 GM II',
        resolution: '9504 x 6336',
        date: 'May 15, 2026',
        description: 'A stunning luxury sports car parked under dramatic city lights.'
    },
    {
        id: 'img-108',
        src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80',
        title: 'Classic Muscle Car',
        category: 'Cars',
        photographer: 'Emma Wilson',
        views: '278.9K',
        camera: 'Canon EOS R5',
        lens: 'RF 24-105mm f/4L',
        resolution: '8192 x 5464',
        date: 'June 02, 2026',
        description: 'A beautifully restored classic muscle car.'
    },
    {
        id: 'img-109',
        src: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80',
        title: 'Modern Supercar',
        category: 'Cars',
        photographer: 'Daniel Brooks',
        views: '401.2K',
        camera: 'Sony A1',
        lens: '85mm f/1.4 GM',
        resolution: '8640 x 5760',
        date: 'June 18, 2026',
        description: 'A high-performance supercar with an aggressive design.'
    },
    {
        id: 'img-110',
        src: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1000&q=80',
        title: 'Luxury Sedan',
        category: 'Cars',
        photographer: 'Sophia Green',
        views: '241.6K',
        camera: 'Nikon Z8',
        lens: '24-70mm f/2.8',
        resolution: '8256 x 5504',
        date: 'July 01, 2026',
        description: 'An elegant luxury sedan with premium styling.'
    },
    {
        id: 'img-111',
        src: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1000&q=80',
        title: 'Off-Road SUV',
        category: 'Cars',
        photographer: 'Lucas Martin',
        views: '356.4K',
        camera: 'Canon EOS R6',
        lens: '70-200mm f/2.8',
        resolution: '6000 x 4000',
        date: 'July 14, 2026',
        description: 'A rugged SUV built for adventure.'
    },
    {
        id: 'img-112',
        src: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80',
        title: 'American Muscle',
        category: 'Cars',
        photographer: 'Olivia Brown',
        views: '289.3K',
        camera: 'Sony A7 IV',
        lens: '35mm f/1.4',
        resolution: '7008 x 4672',
        date: 'August 03, 2026',
        description: 'A powerful American muscle car in bright daylight.'
    },
    {
        id: 'img-113',
        src: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1000&q=80',
        title: 'Electric Car',
        category: 'Cars',
        photographer: 'Benjamin Hall',
        views: '267.9K',
        camera: 'Sony A7C II',
        lens: '50mm f/1.8',
        resolution: '6000 x 4000',
        date: 'August 18, 2026',
        description: 'A sleek modern electric vehicle.'
    },
    {
        id: 'img-114',
        src: 'https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?auto=format&fit=crop&w=1000&q=80',
        title: 'Vintage Convertible',
        category: 'Cars',
        photographer: 'Henry Cooper',
        views: '264.1K',
        camera: 'Nikon D850',
        lens: '24-120mm f/4',
        resolution: '8256 x 5504',
        date: 'September 05, 2026',
        description: 'A beautiful vintage convertible on a scenic road.'
    },
    {
        id: 'img-115',
        src: 'https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1000&q=80',
        title: 'Blue Coupe',
        category: 'Cars',
        photographer: 'Grace Walker',
        views: '239.7K',
        camera: 'Canon EOS R3',
        lens: 'RF 85mm f/1.2',
        resolution: '6000 x 4000',
        date: 'September 20, 2026',
        description: 'A stylish blue sports coupe during sunset.'
    },
    {
        id: 'img-116',
        src: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=80',
        title: 'Performance Car',
        category: 'Cars',
        photographer: 'Charlotte Adams',
        views: '412.8K',
        camera: 'Sony A1',
        lens: '24-70mm GM II',
        resolution: '8640 x 5760',
        date: 'October 08, 2026',
        description: 'A high-performance sports car photographed at night.'
    },
    {
        id: 'img-117',
        src: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=1000&q=80',
        title: 'Color Splash',
        category: 'Abstract',
        photographer: 'Emma Carter',
        views: '245.6K',
        camera: 'Sony A7R V',
        lens: '90mm Macro',
        resolution: '9504 x 6336',
        date: 'May 12, 2026',
        description: 'A vibrant explosion of colorful abstract paint patterns.'
    },
    {
        id: 'img-118',
        src: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1000&q=80',
        title: 'Neon Geometry',
        category: 'Abstract',
        photographer: 'Daniel Brooks',
        views: '218.4K',
        camera: 'Canon EOS R5',
        lens: 'RF 50mm f/1.2L',
        resolution: '8192 x 5464',
        date: 'May 28, 2026',
        description: 'Bright neon geometric shapes creating a futuristic abstract composition.'
    },
    {
        id: 'img-119',
        src: 'https://images.unsplash.com/photo-1515405295579-ba7b45403062?auto=format&fit=crop&w=1000&q=80',
        title: 'Liquid Colors',
        category: 'Abstract',
        photographer: 'Sophia Green',
        views: '312.7K',
        camera: 'Sony A1',
        lens: '100mm Macro',
        resolution: '8640 x 5760',
        date: 'June 08, 2026',
        description: 'Flowing liquid colors blending together into artistic patterns.'
    },
    {
        id: 'img-120',
        src: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1000&q=80',
        title: 'Color Waves',
        category: 'Abstract',
        photographer: 'James Hall',
        views: '198.3K',
        camera: 'Nikon Z8',
        lens: '24-70mm',
        resolution: '8256 x 5504',
        date: 'June 19, 2026',
        description: 'Smooth flowing waves of colorful abstract textures.'
    },
    {
        id: 'img-121',
        src: 'https://images.unsplash.com/photo-1511300636408-a63a89df3482?auto=format&fit=crop&w=1000&q=80',
        title: 'Digital Art',
        category: 'Abstract',
        photographer: 'Olivia White',
        views: '289.5K',
        camera: 'Sony A7 IV',
        lens: '35mm f/1.4',
        resolution: '7008 x 4672',
        date: 'July 04, 2026',
        description: 'Modern digital artwork featuring glowing abstract elements.'
    },
    {
        id: 'img-122',
        src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
        title: 'Abstract Technology',
        category: 'Abstract',
        photographer: 'Lucas Martin',
        views: '276.2K',
        camera: 'Canon EOS R6',
        lens: '85mm',
        resolution: '6000 x 4000',
        date: 'July 16, 2026',
        description: 'Abstract technological circuit patterns with glowing details.'
    },
    {
        id: 'img-123',
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80',
        title: 'Gradient Dreams',
        category: 'Abstract',
        photographer: 'Benjamin Clark',
        views: '230.8K',
        camera: 'Sony A7C II',
        lens: '50mm f/1.8',
        resolution: '6000 x 4000',
        date: 'August 03, 2026',
        description: 'Soft colorful gradients creating a dreamlike abstract background.'
    },
    {
        id: 'img-124',
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
        title: 'Modern Shapes',
        category: 'Abstract',
        photographer: 'Grace Walker',
        views: '247.9K',
        camera: 'Canon EOS R3',
        lens: 'RF 24-70mm',
        resolution: '6000 x 4000',
        date: 'August 18, 2026',
        description: 'Minimal abstract shapes with clean modern aesthetics.'
    },
    {
        id: 'img-125',
        src: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1000&q=80',
        title: 'Cyber Abstract',
        category: 'Abstract',
        photographer: 'Henry Cooper',
        views: '341.6K',
        camera: 'Sony A1',
        lens: '24-70mm GM II',
        resolution: '8640 x 5760',
        date: 'September 02, 2026',
        description: 'Futuristic cyber-inspired abstract artwork with glowing code.'
    },
    {
        id: 'img-126',
        src: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=1000&q=80',
        title: 'Spectrum Flow',
        category: 'Abstract',
        photographer: 'Charlotte Adams',
        views: '295.7K',
        camera: 'Nikon D850',
        lens: '105mm Macro',
        resolution: '8256 x 5504',
        date: 'September 20, 2026',
        description: 'A smooth spectrum of colorful abstract lines and artistic textures.'
    },
    {
        id: 'img-127',
        src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=80',
        title: 'Classic Pizza',
        category: 'Food',
        photographer: 'Emma Carter',
        views: '342.8K',
        camera: 'Canon EOS R5',
        lens: 'RF 50mm f/1.2L',
        resolution: '8192 x 5464',
        date: 'May 10, 2026',
        description: 'A delicious freshly baked pizza topped with cheese, tomatoes, and basil.'
    },
    {
        id: 'img-128',
        src: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=80',
        title: 'Gourmet Burger',
        category: 'Food',
        photographer: 'James Hall',
        views: '298.4K',
        camera: 'Sony A7 IV',
        lens: '85mm f/1.8',
        resolution: '7008 x 4672',
        date: 'May 22, 2026',
        description: 'A juicy gourmet burger layered with fresh vegetables and melted cheese.'
    },
    {
        id: 'img-129',
        src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80',
        title: 'Healthy Salad',
        category: 'Food',
        photographer: 'Sophia Green',
        views: '186.9K',
        camera: 'Nikon Z8',
        lens: '24-70mm',
        resolution: '8256 x 5504',
        date: 'June 02, 2026',
        description: 'A colorful bowl of fresh vegetables and healthy greens.'
    },
    {
        id: 'img-130',
        src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=80',
        title: 'Breakfast Bowl',
        category: 'Food',
        photographer: 'Olivia White',
        views: '221.7K',
        camera: 'Canon EOS R6',
        lens: 'RF 35mm f/1.8',
        resolution: '6000 x 4000',
        date: 'June 15, 2026',
        description: 'A healthy breakfast bowl filled with fruits, oats, and nuts.'
    },
    {
        id: 'img-131',
        src: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=80',
        title: 'Italian Pasta',
        category: 'Food',
        photographer: 'Daniel Brooks',
        views: '275.6K',
        camera: 'Sony A1',
        lens: '90mm Macro',
        resolution: '8640 x 5760',
        date: 'July 01, 2026',
        description: 'Authentic Italian pasta served with rich tomato sauce and herbs.'
    },
    {
        id: 'img-132',
        src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
        title: 'Fine Dining',
        category: 'Food',
        photographer: 'Lucas Martin',
        views: '364.8K',
        camera: 'Sony A7R V',
        lens: '24-70mm GM II',
        resolution: '9504 x 6336',
        date: 'July 18, 2026',
        description: 'An elegant fine dining experience with beautifully plated cuisine.'
    },
    {
        id: 'img-133',
        src: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1000&q=80',
        title: 'Chocolate Dessert',
        category: 'Food',
        photographer: 'Grace Walker',
        views: '315.2K',
        camera: 'Canon EOS R3',
        lens: 'RF 100mm Macro',
        resolution: '6000 x 4000',
        date: 'August 03, 2026',
        description: 'A rich chocolate dessert topped with fresh berries.'
    },
    {
        id: 'img-134',
        src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1000&q=80',
        title: 'Fresh Fruits',
        category: 'Food',
        photographer: 'Benjamin Clark',
        views: '192.5K',
        camera: 'Sony A7C II',
        lens: '50mm f/1.8',
        resolution: '6000 x 4000',
        date: 'August 18, 2026',
        description: 'A colorful assortment of seasonal fresh fruits.'
    },
    {
        id: 'img-135',
        src: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1000&q=80',
        title: 'Pancake Stack',
        category: 'Food',
        photographer: 'Henry Cooper',
        views: '243.7K',
        camera: 'Nikon D850',
        lens: '105mm Macro',
        resolution: '8256 x 5504',
        date: 'September 04, 2026',
        description: 'Fluffy pancakes served with maple syrup and fresh berries.'
    },
    {
        id: 'img-136',
        src: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1000&q=80',
        title: 'Seafood Platter',
        category: 'Food',
        photographer: 'Charlotte Adams',
        views: '286.4K',
        camera: 'Sony A1',
        lens: '24-70mm GM II',
        resolution: '8640 x 5760',
        date: 'September 22, 2026',
        description: 'A premium seafood platter featuring lobster, shrimp, and grilled fish.'
    },
    {
        id: 'img-137',
        src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80',
        title: 'Mountain Adventure',
        category: 'Travel',
        photographer: 'Ethan Carter',
        views: '318.4K',
        camera: 'Sony A7R V',
        lens: '16-35mm f/2.8 GM',
        resolution: '9504 x 6336',
        date: 'May 08, 2026',
        description: 'A breathtaking mountain destination perfect for adventure lovers.'
    },
    {
        id: 'img-138',
        src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80',
        title: 'Road Trip',
        category: 'Travel',
        photographer: 'Emma Wilson',
        views: '284.7K',
        camera: 'Canon EOS R5',
        lens: 'RF 24-70mm f/2.8L',
        resolution: '8192 x 5464',
        date: 'May 21, 2026',
        description: 'A scenic highway leading through beautiful landscapes during a road trip.'
    },
    {
        id: 'img-139',
        src: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1000&q=80',
        title: 'Tropical Paradise',
        category: 'Travel',
        photographer: 'Daniel Brooks',
        views: '396.5K',
        camera: 'Sony A1',
        lens: '24-70mm GM II',
        resolution: '8640 x 5760',
        date: 'June 03, 2026',
        description: 'A tropical island with crystal-clear water and white sandy beaches.'
    },
    {
        id: 'img-140',
        src: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80',
        title: 'Travel Backpack',
        category: 'Travel',
        photographer: 'Sophia Green',
        views: '215.8K',
        camera: 'Nikon Z8',
        lens: '35mm f/1.8',
        resolution: '8256 x 5504',
        date: 'June 16, 2026',
        description: 'A traveler exploring the world with a backpack and camera.'
    },
    {
        id: 'img-141',
        src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=80',
        title: 'Hidden Waterfall',
        category: 'Travel',
        photographer: 'Olivia White',
        views: '352.3K',
        camera: 'Canon EOS R6',
        lens: 'RF 15-35mm',
        resolution: '6000 x 4000',
        date: 'July 01, 2026',
        description: 'A peaceful waterfall hidden deep inside a lush tropical forest.'
    },
    {
        id: 'img-142',
        src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
        title: 'Nature Escape',
        category: 'Travel',
        photographer: 'Lucas Martin',
        views: '278.6K',
        camera: 'Sony A7 IV',
        lens: '20mm f/1.8 G',
        resolution: '7008 x 4672',
        date: 'July 18, 2026',
        description: 'A peaceful travel destination surrounded by mountains and forests.'
    },
    {
        id: 'img-143',
        src: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1000&q=80',
        title: 'City Adventure',
        category: 'Travel',
        photographer: 'Benjamin Hall',
        views: '247.9K',
        camera: 'Sony A7C II',
        lens: '50mm f/1.8',
        resolution: '6000 x 4000',
        date: 'August 05, 2026',
        description: 'Exploring vibrant city streets filled with culture and history.'
    },
    {
        id: 'img-144',
        src: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=80',
        title: 'Airplane Journey',
        category: 'Travel',
        photographer: 'Grace Walker',
        views: '331.4K',
        camera: 'Canon EOS R3',
        lens: 'RF 24-105mm',
        resolution: '6000 x 4000',
        date: 'August 19, 2026',
        description: 'A beautiful view of an airplane flying above the clouds.'
    },
    {
        id: 'img-145',
        src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=80',
        title: 'Forest Retreat',
        category: 'Travel',
        photographer: 'Henry Cooper',
        views: '204.2K',
        camera: 'Nikon D850',
        lens: '24-120mm f/4',
        resolution: '8256 x 5504',
        date: 'September 02, 2026',
        description: 'A relaxing getaway surrounded by dense forests and fresh air.'
    },
    {
        id: 'img-146',
        src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1000&q=80',
        title: 'Sunrise Trek',
        category: 'Travel',
        photographer: 'Charlotte Adams',
        views: '295.7K',
        camera: 'Sony A1',
        lens: '16-35mm GM',
        resolution: '8640 x 5760',
        date: 'September 21, 2026',
        description: 'A memorable sunrise trek offering breathtaking views from the mountain peak.'
    }
];

// --- STATE MANAGEMENT ---
const state = {
    images: [...galleryData],
    activeCategory: 'All',
    searchQuery: '',
    favorites: JSON.parse(localStorage.getItem('lumina_favorites')) || [],
    showFavoritesOnly: false,
    lightboxIndex: 0,
    lightboxOpen: false,
    filteredImages: [...galleryData]
};

// --- DOM ELEMENTS ---
const els = {
    navbar: document.querySelector('.navbar'),
    gallery: document.getElementById('galleryContainer'),
    categoriesFilter: document.getElementById('categoriesFilter'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearch'),
    favoritesBtn: document.getElementById('navFavoritesBtn'),
    favoritesCount: document.getElementById('favoritesCount'),
    emptyState: document.getElementById('emptyState'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    backToTop: document.getElementById('backToTop'),
    toastContainer: document.getElementById('toastContainer'),

    // Lightbox
    lightbox: document.getElementById('lightbox'),
    lbImg: document.getElementById('lightboxImg'),
    lbLoader: document.getElementById('lightboxLoader'),
    lbClose: document.querySelector('.lightbox-close'),
    lbPrev: document.querySelector('.lightbox-nav.prev'),
    lbNext: document.querySelector('.lightbox-nav.next'),
    lbOverlay: document.getElementById('lightboxOverlay'),

    // Lightbox Details
    lbTitle: document.getElementById('lbTitle'),
    lbCategory: document.getElementById('lbCategory'),
    lbViews: document.getElementById('lbViews'),
    lbPhotographer: document.getElementById('lbPhotographer'),
    lbDescription: document.getElementById('lbDescription'),
    lbCamera: document.getElementById('lbCamera'),
    lbLens: document.getElementById('lbLens'),
    lbResolution: document.getElementById('lbResolution'),
    lbDate: document.getElementById('lbDate'),
    lbFavBtn: document.getElementById('lbFavoriteBtn'),
    lbShareBtn: document.getElementById('lbShareBtn'),
    lbDownloadBtn: document.getElementById('lbDownloadBtn')
};

// --- INITIALIZATION ---
function init() {
    setupCategories();
    updateFavoritesCount();
    renderGallery();
    setupEventListeners();
    setupIntersectionObserver();
}

// --- RENDERING & LOGIC ---

function setupCategories() {
    // Generate categories dynamically from data, plus 'All'
    const categories = ['All', ...new Set(galleryData.map(img => img.category))];

    els.categoriesFilter.innerHTML = categories.map(cat => `
        <button class="category-btn ${cat === 'All' ? 'active' : ''}" data-category="${cat}">
            ${cat}
        </button>
    `).join('');
}

function filterImages() {
    state.filteredImages = galleryData.filter(img => {
        // Category filter
        const matchCategory = state.activeCategory === 'All' || img.category === state.activeCategory;

        // Search filter
        const query = state.searchQuery.toLowerCase();
        const matchSearch = query === '' ||
            img.title.toLowerCase().includes(query) ||
            img.category.toLowerCase().includes(query) ||
            img.photographer.toLowerCase().includes(query);

        // Favorites filter
        const matchFavorites = !state.showFavoritesOnly || state.favorites.includes(img.id);

        return matchCategory && matchSearch && matchFavorites;
    });

    renderGallery();
}

function renderGallery() {
    if (state.filteredImages.length === 0) {
        els.gallery.innerHTML = '';
        els.emptyState.style.display = 'block';
        return;
    }

    els.emptyState.style.display = 'none';

    const html = state.filteredImages.map((img, index) => {
        const isFavorited = state.favorites.includes(img.id);

        return `
        <article class="gallery-item" data-index="${index}" data-id="${img.id}">
            <div class="image-wrapper" style="aspect-ratio: ${getAspectRatio(img.resolution)}">
                <img src="${img.src}" alt="${img.title}" class="gallery-img" loading="lazy">
            </div>
            
            <div class="item-overlay">
                <div class="item-header">
                    <button class="action-btn fav-btn ${isFavorited ? 'liked' : ''}" data-id="${img.id}" title="Favorite" aria-label="Favorite">
                        <i class="${isFavorited ? 'ph-fill' : 'ph'} ph-heart"></i>
                    </button>
                </div>
                
                <div class="item-footer">
                    <h3 class="item-title">${img.title}</h3>
                    <div class="item-meta">
                        <span class="photographer">
                            <i class="ph-fill ph-user"></i>
                            ${img.photographer}
                        </span>
                        <span class="tag">${img.category}</span>
                    </div>
                </div>
            </div>
        </article>
    `}).join('');

    els.gallery.innerHTML = html;

    // Re-observe new elements for entrance animation
    setTimeout(() => {
        document.querySelectorAll('.gallery-item').forEach(item => {
            observer.observe(item);

            // Add click listener for lightbox
            item.addEventListener('click', (e) => {
                // Ignore if clicked on favorite button
                if (e.target.closest('.fav-btn')) return;

                const index = parseInt(item.getAttribute('data-index'));
                openLightbox(index);
            });

            // Add click listener for favorite button
            const favBtn = item.querySelector('.fav-btn');
            favBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleFavorite(item.getAttribute('data-id'));
            });
        });
    }, 50);
}

// Utility to estimate aspect ratio based on resolution string (e.g. "6000 x 4000")
function getAspectRatio(resStr) {
    if (!resStr) return '3/2';
    const parts = resStr.split('x').map(s => parseInt(s.trim()));
    if (parts.length === 2 && parts[0] && parts[1]) {
        return `${parts[0]}/${parts[1]}`;
    }
    return '3/2';
}

function toggleFavorite(id) {
    const index = state.favorites.indexOf(id);
    if (index === -1) {
        state.favorites.push(id);
        showToast('Added to favorites', 'success');
    } else {
        state.favorites.splice(index, 1);
        showToast('Removed from favorites', 'info');
    }

    localStorage.setItem('lumina_favorites', JSON.stringify(state.favorites));
    updateFavoritesCount();

    // Update UI without full re-render
    const btns = document.querySelectorAll(`.fav-btn[data-id="${id}"]`);
    btns.forEach(btn => {
        const isFav = state.favorites.includes(id);
        if (isFav) {
            btn.classList.add('liked');
            btn.querySelector('i').className = 'ph-fill ph-heart';
        } else {
            btn.classList.remove('liked');
            btn.querySelector('i').className = 'ph ph-heart';
        }
    });

    // If we're in favorites view and unfavorited, re-render to remove it
    if (state.showFavoritesOnly && index !== -1) {
        filterImages();
    }

    // Update lightbox button if open
    if (state.lightboxOpen && state.filteredImages[state.lightboxIndex].id === id) {
        updateLightboxFavoriteBtn(id);
    }
}

function updateFavoritesCount() {
    els.favoritesCount.textContent = state.favorites.length;
}

// --- LIGHTBOX ---

function openLightbox(index) {
    state.lightboxIndex = index;
    state.lightboxOpen = true;

    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    els.lightbox.classList.add('active');
    els.lightbox.setAttribute('aria-hidden', 'false');

    updateLightboxContent();
}

function closeLightbox() {
    state.lightboxOpen = false;
    document.body.style.overflow = '';
    els.lightbox.classList.remove('active');
    els.lightbox.setAttribute('aria-hidden', 'true');

    // Reset zoom if applied
    els.lbImg.style.transform = '';
}

function updateLightboxContent() {
    const img = state.filteredImages[state.lightboxIndex];
    if (!img) return;

    // Loading state
    els.lbImg.classList.remove('loaded');
    els.lbLoader.style.display = 'block';

    // Set Image
    els.lbImg.src = img.src;
    els.lbImg.alt = img.title;

    els.lbImg.onload = () => {
        els.lbImg.classList.add('loaded');
        els.lbLoader.style.display = 'none';
    };

    // Set Details
    els.lbTitle.textContent = img.title;
    els.lbCategory.textContent = img.category;
    els.lbViews.textContent = img.views;
    els.lbPhotographer.textContent = img.photographer;
    els.lbDescription.textContent = img.description;
    els.lbCamera.textContent = img.camera;
    els.lbLens.textContent = img.lens;
    els.lbResolution.textContent = img.resolution;
    els.lbDate.textContent = img.date;

    // Update Nav visibility
    els.lbPrev.style.display = state.lightboxIndex > 0 ? 'flex' : 'none';
    els.lbNext.style.display = state.lightboxIndex < state.filteredImages.length - 1 ? 'flex' : 'none';

    // Update favorite button
    updateLightboxFavoriteBtn(img.id);
}

function updateLightboxFavoriteBtn(id) {
    const isFav = state.favorites.includes(id);
    if (isFav) {
        els.lbFavBtn.classList.add('active');
        els.lbFavBtn.querySelector('i').className = 'ph-fill ph-heart';
    } else {
        els.lbFavBtn.classList.remove('active');
        els.lbFavBtn.querySelector('i').className = 'ph ph-heart';
    }
}

function navigateLightbox(dir) {
    let newIndex = state.lightboxIndex + dir;
    if (newIndex >= 0 && newIndex < state.filteredImages.length) {
        state.lightboxIndex = newIndex;
        updateLightboxContent();
    }
}

// --- INTERSECTION OBSERVER (Animations) ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

function setupIntersectionObserver() {
    // Observe initial elements
    document.querySelectorAll('.gallery-item').forEach(item => {
        observer.observe(item);
    });
}

// --- TOAST NOTIFICATIONS ---
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icon = type === 'success' ? 'ph-check-circle' : 'ph-info';

    toast.innerHTML = `
        <i class="ph ${icon}"></i>
        <span>${message}</span>
    `;

    els.toastContainer.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// --- EVENT LISTENERS ---
function setupEventListeners() {

    // Categories
    els.categoriesFilter.addEventListener('click', (e) => {
        if (e.target.classList.contains('category-btn')) {
            // Remove active from all
            document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
            // Add to clicked
            e.target.classList.add('active');

            state.activeCategory = e.target.getAttribute('data-category');
            // Reset favorites view when clicking category
            if (state.showFavoritesOnly) {
                state.showFavoritesOnly = false;
                els.favoritesBtn.classList.remove('active');
            }
            filterImages();
        }
    });

    // Search
    els.searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        els.clearSearchBtn.style.display = state.searchQuery ? 'block' : 'none';
        filterImages();
    });

    els.clearSearchBtn.addEventListener('click', () => {
        els.searchInput.value = '';
        state.searchQuery = '';
        els.clearSearchBtn.style.display = 'none';
        filterImages();
    });

    // Favorites Toggle in Nav
    els.favoritesBtn.addEventListener('click', () => {
        state.showFavoritesOnly = !state.showFavoritesOnly;
        els.favoritesBtn.classList.toggle('active');

        if (state.showFavoritesOnly) {
            // Reset category filter when viewing favorites
            document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelector('.category-btn[data-category="All"]').classList.add('active');
            state.activeCategory = 'All';
            showToast('Showing your favorites', 'info');
        }

        filterImages();
    });

    // Reset Filters from Empty State
    els.resetFiltersBtn.addEventListener('click', () => {
        els.searchInput.value = '';
        state.searchQuery = '';
        els.clearSearchBtn.style.display = 'none';

        state.showFavoritesOnly = false;
        els.favoritesBtn.classList.remove('active');

        document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector('.category-btn[data-category="All"]').classList.add('active');
        state.activeCategory = 'All';

        filterImages();
    });

    // Lightbox Controls
    els.lbClose.addEventListener('click', closeLightbox);
    els.lbOverlay.addEventListener('click', closeLightbox);

    els.lbPrev.addEventListener('click', () => navigateLightbox(-1));
    els.lbNext.addEventListener('click', () => navigateLightbox(1));

    // Lightbox Action Buttons
    els.lbFavBtn.addEventListener('click', () => {
        const id = state.filteredImages[state.lightboxIndex].id;
        toggleFavorite(id);
    });

    els.lbShareBtn.addEventListener('click', async () => {
        const img = state.filteredImages[state.lightboxIndex];
        if (navigator.share) {
            try {
                await navigator.share({
                    title: img.title,
                    text: `Check out this amazing photo by ${img.photographer} on Lumina!`,
                    url: window.location.href
                });
                showToast('Shared successfully!', 'success');
            } catch (err) {
                console.log('Error sharing', err);
            }
        } else {
            // Fallback copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            showToast('Link copied to clipboard!', 'success');
        }
    });

    els.lbDownloadBtn.addEventListener('click', () => {
        const img = state.filteredImages[state.lightboxIndex];
        showToast('Starting high-res download...', 'success');

        // Mock download
        setTimeout(() => {
            const a = document.createElement('a');
            a.href = img.src;
            a.download = `${img.title.replace(/\s+/g, '-').toLowerCase()}-lumina.jpg`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        }, 800);
    });

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (!state.lightboxOpen) return;

        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });

    // Scroll Events
    window.addEventListener('scroll', () => {
        // Navbar styling on scroll
        if (window.scrollY > 50) {
            els.navbar.classList.add('scrolled');
        } else {
            els.navbar.classList.remove('scrolled');
        }

        // Back to top button visibility
        if (window.scrollY > 500) {
            els.backToTop.classList.add('visible');
        } else {
            els.backToTop.classList.remove('visible');
        }
    }, { passive: true });

    // Back to top click
    els.backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Start app
document.addEventListener('DOMContentLoaded', init);
