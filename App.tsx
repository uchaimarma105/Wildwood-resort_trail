import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Phone, Mail, Globe, MapPin, Facebook, Instagram, Twitter, Upload, Plus, X } from 'lucide-react';
import navBg from './assets/images/nav_background_1781379935321.jpg';
import logoImg from './assets/images/logo_1781380896158.jpg';

const LogoSVG = ({ className = "" }: { className?: string }) => (
  <img src="https://i.postimg.cc/DZnM446f/FB-IMG-1781412125436.jpg" alt="Wildwood Resort Logo" className={`object-cover rounded-full ${className}`} />
);

const PoolIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <path d="M22 10 L22 40 M42 10 LL42 40" strokeWidth="3" />
    <path d="M22 18 L42 18 M22 28 L42 28 M22 38 L42 38" />
    <path d="M10 48 Q 16 42, 22 48 T 34 48 T 46 48 T 54 48" strokeWidth="3"/>
    <path d="M10 56 Q 16 50, 22 56 T 34 56 T 46 56 T 54 56" strokeWidth="3"/>
  </svg>
);

const BootIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <path d="M16 50 L16 30 Q 16 20, 26 20 L36 20 C 44 20, 50 26, 50 34 L52 46 C 52 48, 50 50, 48 50 Z" strokeWidth="3"/>
    <path d="M14 50 L54 50 L54 56 L14 56 Z" fill="currentColor" />
    <path d="M30 38 L24 38 M32 30 L24 30 M34 24 L24 24" strokeWidth="3"/>
  </svg>
);

const StonesIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" className="w-full h-full">
    <ellipse cx="32" cy="52" rx="22" ry="8" />
    <ellipse cx="32" cy="38" rx="16" ry="6" />
    <ellipse cx="32" cy="26" rx="12" ry="5" />
    <ellipse cx="32" cy="16" rx="8" ry="4" />
  </svg>
);

const accommodationsData = [
  {
    id: 1,
    name: "Jhumghar (Traditional Hill Cottage)",
    description: "Embrace authentic eco-living in our traditional 'Jumghor' Cottage, masterfully crafted from natural bamboo, wood, and a rustic thatched (Chon) roof. Designed in the classic indigenous stilt-house style, the natural bamboo structure and thatched roof keep the interiors pleasantly cool and breezy. It’s the ultimate tribal-style retreat, perfectly paired with modern comforts.",
    price: "2000 TK",
    image: "https://i.postimg.cc/Z5Q7HDcZ/IMG-4591.jpg",
    amenities: [
      "Power Supply",
      "Running Water",
      "Attached Bathroom",
      "Multi-plug Charging Points",
      "Room Service & Security",
      "Attached Balcony with Scenic View"
    ],
    gallery: [
      "https://i.postimg.cc/Z5Q7HDcZ/IMG-4591.jpg",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 2,
    name: "A Frame House",
    description: "Experience modern style with outstanding service details, infinity panoramas, and exceptional comfort in our gorgeous A-Frame house, designed for absolute relaxation and natural peace.",
    price: "2,500 BDT per night",
    image: "https://i.postimg.cc/Bb6sDVpZ/IMG-20260614-111456.png",
    amenities: [
      "Power Supply",
      "Running Water",
      "Attached Bathroom",
      "Multi-plug Charging Points",
      "Room Service & Security",
      "Attached Balcony with Scenic View"
    ],
    gallery: [
      "https://i.postimg.cc/Bb6sDVpZ/IMG-20260614-111456.png",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 3,
    name: "Tree- House",
    description: "Perched high among the lush green canopy, our cozy 'Tree-House' is the ultimate romantic escape. Handcrafted from premium wood and bamboo on sturdy natural trees, this intimate nest offers a unique bird’s-eye view of the surrounding hills. Wake up to the rustling of leaves and the chirping of wild birds for an unforgettable, magical retreat.",
    price: "2,500 BDT per night",
    image: "https://i.postimg.cc/NFMYTzDs/FB-IMG-1781414111726.jpg",
    amenities: [
      "Power Supply",
      "Running Water",
      "Attached Bathroom",
      "Multi-plug Charging Points",
      "Room Service & Security",
      "Attached Balcony with Scenic View"
    ],
    gallery: [
      "https://i.postimg.cc/NFMYTzDs/FB-IMG-1781414111726.jpg",
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 4,
    name: "Double A Frame House ",
    description: "Experience modern eco-luxury in our stylish 'Double A-Frame House'. Crafted with high-quality wood and a sleek, durable tin structure, this triangular-shaped cottage offers a perfect western-resort vibe in the heart of the hills. Featuring large glass windows, it lets you soak in the panoramic views of the Matamuhuri River right from the comfort of your cozy bed.",
    price: "2500 BDT per night",
    image: "https://i.postimg.cc/v87KyhQP/IMG-4637.jpg",
    amenities: [
      "Power Supply",
      "Running Water",
      "Attached Bathroom",
      "Multi-plug Charging Points",
      "Room Service & Security",
      "Attached Balcony with Scenic View"
    ],
    gallery: [
      "https://i.postimg.cc/v87KyhQP/IMG-4637.jpg"
    ]
  }
];

type MediaType = 'image' | 'video';

interface MediaItem {
  id: string;
  type: MediaType;
  url: string;
  title?: string;
}

const initialMedia: MediaItem[] = [
  { id: '1', type: 'image', url: 'https://i.postimg.cc/ZKTM5NnZ/IMG-4601.jpg', title: 'Main Feature' },
  { id: '2', type: 'image', url: 'https://i.postimg.cc/Hxdh88z7/FB-IMG-1781412142787.jpg', title: 'Resort View' },
  { id: '3', type: 'image', url: 'https://i.postimg.cc/xCv60jSN/IMG-4596.jpg', title: 'Cottage Comfort' },
  { id: '4', type: 'image', url: 'https://i.postimg.cc/B64VPPpF/IMG-20260614-104528.png', title: 'Scenic Landscape' },
  { id: '5', type: 'image', url: 'https://i.postimg.cc/3Nhbp4ZX/IMG-4616.jpg', title: 'Lounge Area' },
  { id: '6', type: 'video', url: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fshare%2Fr%2F1G79eJXw51%2F&show_text=0&width=500', title: 'Wildwood Resort Reel' }
];

function getEmbedUrl(url: string) {
  let embedUrl = url;
  try {
    if (url.includes('youtube.com/watch?v=')) {
      const urlObj = new URL(url);
      const v = urlObj.searchParams.get('v');
      embedUrl = `https://www.youtube.com/embed/${v}`;
    } else if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1].split('?')[0];
      embedUrl = `https://www.youtube.com/embed/${id}`;
    } else if (url.includes('vimeo.com/')) {
      const id = url.split('vimeo.com/')[1].split('?')[0];
      embedUrl = `https://player.vimeo.com/video/${id}`;
    } else if (url.includes('facebook.com/')) {
      embedUrl = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=0&width=500`;
    }
  } catch (e) {}
  return embedUrl;
}

const MediaGallery = () => {
  const [mediaList, setMediaList] = useState<MediaItem[]>(initialMedia);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [newMediaType, setNewMediaType] = useState<MediaType>('image');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const type = file.type.startsWith('video') ? 'video' : 'image';
      const url = URL.createObjectURL(file);
      setMediaList([...mediaList, { id: Date.now().toString(), type, url }]);
      setIsModalOpen(false);
    }
  };

  const handleLinkAdd = () => {
    if (newMediaUrl) {
      const finalUrl = newMediaType === 'video' ? getEmbedUrl(newMediaUrl) : newMediaUrl;
      setMediaList([...mediaList, { id: Date.now().toString(), type: newMediaType, url: finalUrl }]);
      setIsModalOpen(false);
      setNewMediaUrl('');
    }
  };

  return (
    <section className="w-full py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-black font-bold mb-4">Experience Wildwood Resort</h2>
          <p className="text-gray-600 font-sans text-lg">(Gallery & Videos)</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {mediaList.map((media) => (
             <div key={media.id} className="relative group rounded-2xl overflow-hidden shadow-lg bg-black">
              {media.type === 'video' ? (
                <iframe 
                  src={media.url} 
                  className="w-full h-full object-cover"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <img src={media.url} alt="Gallery item" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              )}
            </div>
          ))}

          {/* Add Media Card */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl bg-white text-gray-500 hover:text-forest hover:border-forest hover:bg-forest/5 transition-colors gap-3 h-full"
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-forest/10 transition-colors">
              <Plus size={24} />
            </div>
            <span className="font-medium font-sans">Add Media</span>
          </button>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl relative">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute right-4 top-4 text-gray-400 hover:text-black transition-colors"
                title="Close"
              >
                <X size={20} />
              </button>
              
              <h3 className="text-2xl font-serif font-bold text-black mb-6">Add New Media</h3>
              
              <div className="space-y-6 text-left">
                {/* File Upload */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Upload File</label>
                  <label className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 hover:border-forest transition-colors">
                    <div className="flex flex-col items-center gap-2 text-gray-500">
                      <Upload size={24} />
                      <span className="text-sm">Click to select image or video</span>
                    </div>
                    <input type="file" className="hidden" accept="image/*,video/*" onChange={handleFileUpload} />
                  </label>
                </div>

                <div className="relative border-t border-gray-200 mt-6 pt-6">
                  <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 bg-white px-3 text-xs text-gray-400 font-bold uppercase tracking-wider">
                    OR
                  </div>
                </div>

                {/* Link Upload */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Embed via Link</label>
                  <div className="flex gap-2 mb-3">
                    <button 
                      onClick={() => setNewMediaType('image')}
                      className={`flex-1 py-2 rounded-lg font-medium text-sm transition-colors ${newMediaType === 'image' ? 'bg-forest text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      Image URL
                    </button>
                    <button 
                      onClick={() => setNewMediaType('video')}
                      className={`flex-1 py-2 rounded-lg font-medium text-sm transition-colors ${newMediaType === 'video' ? 'bg-forest text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      Video Link
                    </button>
                  </div>
                  <input 
                    type="text" 
                    value={newMediaUrl}
                    onChange={(e) => setNewMediaUrl(e.target.value)}
                    placeholder={newMediaType === 'video' ? "YouTube or Vimeo URL" : "https://example.com/image.jpg"}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest focus:border-transparent mb-3 text-sm text-black"
                  />
                  <button 
                    onClick={handleLinkAdd}
                    disabled={!newMediaUrl}
                    className="w-full py-3 bg-tan text-forest font-bold rounded-xl hover:bg-[#d6aa7c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add to Gallery
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

const heroImages = [
  "https://i.postimg.cc/v87KyhQP/IMG-4637.jpg",
  "https://i.postimg.cc/3Nhbp4ZX/IMG-4616.jpg",
  "https://i.postimg.cc/ZnmD3BL9/IMG-4620.jpg"
];

function HeroSlider() {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {heroImages.map((img, idx) => (
        <img 
          key={idx}
          src={img} 
          alt={`Resort view ${idx + 1}`} 
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${idx === currentIndex ? 'opacity-100' : 'opacity-0'}`} 
        />
      ))}
    </>
  );
}

function DiningSection() {
  return (
    <section className="w-full py-24 bg-white border-t border-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Dining Split Layout */}
        <div className="flex flex-col lg:flex-row items-stretch gap-16 mb-28">
          {/* Left Column */}
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-block tracking-widest text-sm font-bold text-gray-400 uppercase mb-4 font-sans">
              FINE FOOD
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-black font-bold mb-6 leading-tight">
              Dining at Wildwood: Where Nature Meets Flavors
            </h2>
            <div className="text-gray-600 font-sans text-base leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 space-y-4 text-left">
              <p>
                The crown jewel of our resort is our unique, two-story wooden open-air dining pavilion. Crafted entirely from premium wood, this spacious dining area is designed to blend seamlessly with nature, offering a continuous breeze and an unmatched rustic charm.
              </p>
              <p>
                <strong>The Ground Floor (Rustic Dining Experience):</strong> Immerse yourself in a serene, village-style ambiance. Featuring beautifully crafted traditional dining setups, it’s the perfect spacious spot to enjoy authentic meals with family and friends.
              </p>
              <p>
                <strong>The Upper Deck (The Ultimate View & Lounge):</strong> A place you’ll never want to leave! The upper floor serves as an exclusive open lounge. Sit back, relax, and get lost in the breathtaking dual views—the majestic Matamuhuri River winding on one side and the panoramic sweep of the entire Lama landscape on the other.
              </p>
              <p>
                It’s more than just a dining space; it’s an unforgettable experience where good food, endless conversations, and nature’s finest views come together.
              </p>
            </div>
            <button className="border-2 border-forest text-forest font-bold px-10 py-3.5 rounded-full text-sm hover:bg-forest hover:text-white transition uppercase tracking-widest">
              Read More
            </button>
          </div>
          
          {/* Right Column */}
          <div className="flex-1 w-full relative min-h-[450px] lg:min-h-0">
            <div className="absolute inset-0 border-2 border-tan rounded-2xl transform translate-x-4 translate-y-4"></div>
            <img 
              src="https://i.postimg.cc/hjc5QQsf/IMG-20260614-105538.png" 
              alt="Wildwood Dining" 
              className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-xl z-10"
            />
          </div>
        </div>

        {/* Full Entertainment Row */}
        <div className="text-center w-full">
            <h2 className="text-4xl md:text-5xl font-serif text-black font-bold mb-4">Full Entertainment</h2>
            <p className="text-gray-600 font-sans text-xl italic font-medium">Wildwood BBQ & Special Treats</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 mt-12 gap-8">
               <div className="overflow-hidden rounded-2xl shadow-lg relative group">
                 <img src="https://i.postimg.cc/J4X7Q9m0/dr-pepper-bbq-chicken-recipe-1-682f1e460dd1f.jpg" className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-700"/>
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition duration-700"></div>
                 <h3 className="absolute bottom-6 left-6 text-2xl font-serif font-bold text-white shadow-sm">BBQ Nights</h3>
               </div>
               <div className="overflow-hidden rounded-2xl shadow-lg relative group">
                 <img src="https://i.postimg.cc/B64VPPpb/IMG-20260614-105818.png" className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-700"/>
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition duration-700"></div>
                 <h3 className="absolute bottom-6 left-6 text-2xl font-serif font-bold text-white shadow-sm">Special Treats</h3>
               </div>
            </div>
        </div>

        {/* Wildwood Dining: Our Selected Menus */}
        <div className="mt-20 text-center w-full" id="rooftop-dining-menus">
          <h2 className="text-3xl md:text-4xl font-serif text-black font-bold mb-3">Wildwood Dining: Our Selected Menus</h2>
          <p className="text-gray-500 font-sans text-sm tracking-wider uppercase mb-12">Delicious packages prepared with fresh local ingredients</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-4xl mx-auto mb-10">
            {/* Card 1: Traditional Hill Platter */}
            <div className="bg-cream/40 border border-tan/30 rounded-2xl p-8 shadow-sm flex flex-col justify-between hover:border-tan transition duration-300">
              <div style={{ fontSize: "19px" }}>
                <span className="text-xs font-bold text-tan uppercase tracking-wider block mb-2 font-sans" style={{ fontSize: "16px" }}>Specialty Platter</span>
                <h4 className="text-2xl font-serif font-bold text-forest mb-4">Traditional Hill Platter</h4>
                <div className="border-t border-tan/20 pt-4 mb-6">
                  <span className="text-sm font-semibold text-forest block mb-3 font-sans">Menu Options:</span>
                  <ul className="text-gray-700 font-sans space-y-2.5 text-base">
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-tan"></span>
                      <span>Jhum Rice</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-tan"></span>
                      <span>Bamboo Chicken</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-tan"></span>
                      <span>Hill Chicken</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-tan"></span>
                      <span>Touja Thali</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-tan"></span>
                      <span>Jhum Dal</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-tan"></span>
                      <span>Salad</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-tan/20 pt-4 mt-auto">
                <span className="text-xs text-gray-500 block uppercase tracking-wider font-sans">Price</span>
                <span className="text-xl font-sans font-bold text-forest">Price Varies by Order</span>
              </div>
            </div>

            {/* Card 2: Regular Package */}
            <div className="bg-cream/40 border border-tan/30 rounded-2xl p-8 shadow-sm flex flex-col justify-between hover:border-tan transition duration-300">
              <div style={{ fontSize: "18px" }}>
                <span className="text-xs font-bold text-tan uppercase tracking-wider block mb-2 font-sans" style={{ fontSize: "15px" }}>Full Day Meals</span>
                <h4 className="text-2xl font-serif font-bold text-forest mb-4">Regular Package</h4>
                <div className="border-t border-tan/20 pt-4 mb-6 space-y-4">
                  <div>
                    <span className="text-xs font-bold text-forest uppercase tracking-wider block font-sans">Breakfast</span>
                    <p className="text-gray-700 font-sans text-sm">Egg Khichuri (ডিম খিচুড়ি)</p>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-forest uppercase tracking-wider block font-sans">Lunch</span>
                    <p className="text-gray-700 font-sans text-sm leading-relaxed">
                      Plain Rice, Dal, Chicken Bhuna, Mixed Vegetables, and Salad (ভাত, ডাল, মুরগি ভুনা, সবজি ও সালাদ)
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-forest uppercase tracking-wider block font-sans">Dinner</span>
                    <p className="text-gray-700 font-sans text-sm">Paratha and Chicken BBQ (পরোটা আর বারবিকিউ)</p>
                  </div>
                </div>
              </div>
              <div className="border-t border-tan/20 pt-4 mt-auto">
                <span className="text-xs text-gray-500 block uppercase tracking-wider font-sans">Price</span>
                <span className="text-xl font-sans font-bold text-forest">750 BDT <span className="text-sm font-normal text-gray-500">per person</span></span>
              </div>
            </div>
          </div>

          {/* Customized Orders Block */}
          <div className="bg-cream/20 border border-dashed border-tan/40 rounded-2xl p-6 md:p-8 max-w-4xl mx-auto text-left hover:border-tan transition duration-300">
            <h4 className="text-xl font-serif font-bold text-forest mb-2">Customized Orders</h4>
            <p className="text-gray-700 font-sans text-base leading-relaxed" style={{ fontSize: "18px" }}>
              Want something extra or unique? You can customize your meals and curate a menu based on your personal choice and appetite by consulting with our chef.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'accommodations'>('home');
  const [selectedRoom, setSelectedRoom] = useState<typeof accommodationsData[0] | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const headerRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const updateHeaderHeight = () => {
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };
    
    updateHeaderHeight();
    window.addEventListener('resize', updateHeaderHeight);
    return () => window.removeEventListener('resize', updateHeaderHeight);
  }, [currentView]);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollSlider = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -sliderRef.current.clientWidth : sliderRef.current.clientWidth;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex justify-center w-full min-h-screen">
      <div className="w-full max-w-[1240px] bg-white shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col items-center overflow-x-hidden md:rounded-lg relative">
        
        {/* Header Section */}
        <header 
          ref={headerRef}
          style={{ position: 'fixed', top: 0, width: '100%', maxWidth: '1240px', zIndex: 60 }}
          className={`flex flex-row bg-[#0d441d] md:bg-white transition-all duration-300 ease-in-out !mb-0 !pb-0 h-14 md:h-[90px] overflow-hidden ${isScrolled ? 'shadow-[0_4px_12px_rgba(0,0,0,0.05)] border-b border-black/5' : ''}`}
        >
          {/* Mobile Green Nav Background */}
          <div className="absolute inset-0 w-full h-full object-cover md:hidden pointer-events-none">
             <img src={navBg} alt="Navigation Background" className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-[#0d441d]/75 mix-blend-multiply"></div>
          </div>

          {/* Left White Area & Logo */}
          <div className="w-[18%] min-w-[56px] max-w-[70px] md:w-[320px] h-full md:h-auto md:min-h-[90px] flex items-center justify-center shrink-0 bg-transparent z-50 relative mr-1 sm:mr-2 md:mr-0">
             <div className="w-8 h-8 md:w-[100px] md:h-[100px] md:absolute md:top-[-10px] md:left-1/2 md:-translate-x-1/2 bg-transparent flex justify-center items-center cursor-pointer transition-transform duration-300 hover:scale-105" onClick={() => setCurrentView('home')}>
                <LogoSVG className="w-full h-full" />
             </div>
          </div>
          
          {/* Green Nav Belt */}
          <div className="flex-1 min-w-0 flex flex-row items-center relative h-full md:h-auto">
             <div className="absolute inset-0 w-full h-full object-cover hidden md:block pointer-events-none">
                <img src={navBg} alt="Navigation Background" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#0d441d]/70 mix-blend-multiply"></div>
             </div>

             <nav className="relative z-10 flex flex-row w-full h-full items-center justify-between md:justify-start md:pl-[25px]">
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); setCurrentView('home'); }} 
                  className="flex-1 md:flex-none flex justify-center items-center px-1 sm:px-2 md:px-10 font-bold text-[11px] sm:text-xs md:text-lg h-full md:h-[90px] whitespace-nowrap transition-colors duration-200 text-white hover:text-tan bg-transparent border-0 border-none no-underline"
                >
                  Home
                </a>
                <a 
                  href="#" 
                  className="flex-1 md:flex-none flex justify-center items-center px-1 sm:px-2 md:px-8 text-white hover:text-tan transition-colors duration-200 font-medium text-[11px] sm:text-xs md:text-lg h-full md:h-[90px] whitespace-nowrap"
                >
                  About Us
                </a>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); setCurrentView('accommodations'); }} 
                  className={`flex-1 md:flex-none flex justify-center items-center px-1 sm:px-2 md:px-8 font-medium text-[11px] sm:text-xs md:text-lg h-full md:h-[90px] whitespace-nowrap transition-colors duration-200 ${currentView === 'accommodations' ? 'bg-tan/15 text-tan border-b-2 border-tan md:border-b-0' : 'text-white hover:text-tan'}`}
                >
                  Accommodation
                </a>
                <a 
                  href="tel:01334-324697" 
                  className="flex-1 md:flex-none flex justify-center items-center px-1 sm:px-2 md:px-8 text-white hover:text-tan transition-colors duration-200 font-medium text-[11px] sm:text-xs md:text-lg h-full md:h-[90px] whitespace-nowrap"
                >
                  Call
                </a>
                <div className="flex-1 md:flex-none flex items-center justify-center h-full px-1 sm:px-2 md:px-0">
                  <a 
                    href="https://wa.me/8801334324697" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center justify-center gap-1 bg-white text-forest hover:bg-white/95 px-2 py-1 rounded-full font-bold text-[10px] sm:text-xs shadow-md transition-all duration-200 md:bg-transparent md:text-[#25D366] md:hover:text-[#20BD5A] md:p-0 md:font-medium md:text-lg md:h-[90px] md:rounded-none md:shadow-none md:gap-2 md:px-8 whitespace-nowrap"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 md:w-5 md:h-5 fill-[#25D366] md:fill-currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                    </svg>
                    <span>WhatsApp</span>
                  </a>
                </div>
             </nav>
          </div>
        </header>

        <main className="w-full relative flex-1 flex flex-col pt-14 md:pt-[90px] !-mt-[1px]">
          {currentView === 'home' ? (
            <>
            {/* Hero Section */}
            <section className="relative w-full h-[400px] md:h-[650px] bg-gray-900 overflow-hidden !mt-[-10px]">
              <HeroSlider />
              <div className="absolute inset-0 bg-black/30"></div>
              <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-4 pt-12 md:pt-0">
                <h1 className="text-4xl md:text-7xl font-serif text-white font-bold mb-4 drop-shadow-xl">Wildwood Resort</h1>
                <p className="text-lg md:text-2xl text-white font-sans mb-10 drop-shadow-md">Peace & Loving Nature</p>
                <a 
                  href="https://wa.me/8801334324697"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-3 bg-tan text-forest font-bold py-3.5 px-10 rounded-full text-lg shadow-xl hover:bg-[#d6aa7c] transition-all hover:-translate-y-1 duration-300 hover:shadow-2xl"
                >
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="group-hover:scale-110 transition-transform duration-300">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                  </svg>
                  <span>Book Your Stay</span>
                </a>
              </div>
            </section>

            {/* About Us Section */}
            <section className="relative w-full py-24 bg-cream">
              {/* Subtle wood texture */}
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/wood-pattern.png')` }}></div>
              <div className="max-w-[900px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
                <div className="flex justify-center md:justify-end">
                    <div className="w-80 h-80 rounded-full flex items-center justify-center bg-transparent drop-shadow-lg p-2">
                      <LogoSVG className="w-full h-full drop-shadow-md" />
                    </div>
                </div>
                <div className="text-left md:pl-8">
                  <h2 className="text-4xl font-serif text-black font-bold mb-4">About Us</h2>
                  <p className="text-xl font-bold font-sans text-gray-900 mb-4">Our Story: A Sanctuary in the Lap of Nature</p>
                  <div className="text-gray-700 font-sans leading-relaxed mb-6 space-y-4">
                    <p>Nestled in the lush green hills of Lama, Bandarban, and sitting right beside the historic Matamuhuri River, our resort is a dream escape designed for those who seek peace, privacy, and pure connection with nature. Far away from the chaos of city life, we offer a serene sanctuary where time slows down.</p>
                    {isAboutExpanded && (
                      <>
                        <p><strong>Immersive Eco-Luxury:</strong> Spread across a beautiful landscape, our resort blends rustic charm with modern comfort. Wake up to the sound of flowing water, panoramic mountain views, and the freshest forest air.</p>
                        <p><strong>Thoughtful Hospitality:</strong> From our unique two-story wooden dining pavilion to our cozy, view-optimized cottages, every corner is built with love and care to ensure you feel at home while experiencing the wild beauty of the hills.</p>
                        <p><strong>Our Mission:</strong> We don't just provide a place to stay; we curate unforgettable experiences. Whether it's an endless conversation over the upper-deck lounge or savoring local flavors, we promise a retreat that rejuvenates your soul.</p>
                      </>
                    )}
                  </div>
                  <button onClick={() => setIsAboutExpanded(!isAboutExpanded)} className="font-bold text-black border-b-2 border-black pb-1 tracking-wide hover:text-forest hover:border-forest transition">
                    {isAboutExpanded ? 'Show Less' : 'Read More'}
                  </button>
                </div>
              </div>
            </section>

            {/* Accommodations Section */}
            <section className="w-full py-24 bg-white">
              <div className="max-w-5xl mx-auto px-6 relative group">
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-serif text-black font-bold mb-6">Accommodations (Our Cottages)</h2>
                  <button 
                    onClick={() => setCurrentView('accommodations')}
                    className="bg-forest text-white font-bold py-2.5 px-8 rounded-full text-sm hover:bg-[#1b5c32] shadow-md transition mx-auto"
                  >
                    View All Accommodations
                  </button>
                </div>
                
                <button 
                  onClick={() => scrollSlider('left')} 
                  className="absolute left-0 top-[60%] -translate-y-1/2 -translate-x-2 md:-translate-x-6 z-10 bg-white shadow-xl rounded-full p-3 text-forest hover:bg-forest hover:text-white transition opacity-0 group-hover:opacity-100 hidden md:block"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <div ref={sliderRef} className="flex overflow-x-auto snap-x snap-mandatory gap-6 md:gap-12 pb-8 hide-scrollbar">
                  {accommodationsData.map((room) => (
                    <div key={room.id} className="snap-center shrink-0 w-[85vw] md:w-[calc(50%-1.5rem)] bg-white rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-50 flex flex-col hover:-translate-y-1 transition-transform duration-300">
                      <img src={room.image} alt={room.name} className="w-full h-64 object-cover rounded-xl mb-6" />
                      <h3 className="text-2xl font-serif font-bold text-black mb-2">{room.name}</h3>
                      <p className="text-gray-600 font-sans mb-6 leading-relaxed flex-1">{room.description}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-forest font-bold text-2xl">
                          {room.price}
                        </span>
                        <button onClick={() => setSelectedRoom(room)} className="bg-tan text-forest font-bold px-6 py-2.5 rounded-full text-sm hover:bg-[#d6aa7c] transition">View Details</button>
                      </div>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => scrollSlider('right')} 
                  className="absolute right-0 top-[60%] -translate-y-1/2 translate-x-2 md:translate-x-6 z-10 bg-white shadow-xl rounded-full p-3 text-forest hover:bg-forest hover:text-white transition opacity-0 group-hover:opacity-100 hidden md:block"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </section>

            {/* Dining Section */}
            <DiningSection />

            {/* Media Gallery Section */}
            <MediaGallery />

            {/* Amenities Section */}
            <section className="w-full py-24 bg-white relative">
              <div className="max-w-5xl mx-auto px-6 relative z-10">
                <h2 className="text-4xl text-center font-serif text-black font-bold mb-20">Amenities & Experiences</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
                  
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 mb-8 text-forest">
                      <PoolIcon />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-black mb-3">Hilltop Swimming Pool</h3>
                    <p className="text-gray-600 font-sans leading-relaxed text-sm">Infinity pool is nestled perfectly among our gorgeous hilltop, offering a serene swimming experience.</p>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 mb-8 text-forest">
                      <BootIcon />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-black mb-3">Guided Nature Trails</h3>
                    <p className="text-gray-600 font-sans leading-relaxed text-sm">Hiking boots trail toward serene paths through vibrant indoor forests and guided nature trails.</p>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 mb-8 text-forest">
                      <StonesIcon />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-black mb-3">Serene Nature Walks</h3>
                    <p className="text-gray-600 font-sans leading-relaxed text-sm">Serene nature walks alongside perfectly stacked zen stones to inspire calmness and tranquility.</p>
                  </div>

                </div>
              </div>
            </section>

            {/* Testimonials Section */}
            <section className="w-full py-24 bg-white border-t border-gray-50">
              <div className="max-w-[1000px] mx-auto px-6 text-center">
                <h2 className="text-4xl font-serif text-black font-bold mb-2">Guest Testimonials</h2>
                <p className="text-gray-600 font-sans text-lg mb-12">What Guests Say</p>
                
                <div className="flex flex-col md:flex-row items-center justify-between relative">
                  <button className="hidden md:block absolute -left-12 top-1/2 -translate-y-1/2 p-3 text-gray-300 hover:text-black transition z-10 bg-white rounded-full shadow-md">
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full z-0 relative">
                    
                    <div className="bg-white rounded-2xl shadow-[0_4px_25px_rgb(0,0,0,0.06)] p-8 border border-gray-50 flex flex-col text-left hover:-translate-y-1 transition duration-300 relative group">
                      <div className="absolute top-6 right-6 text-tan opacity-30 group-hover:opacity-100 transition duration-300">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
                      </div>
                      <div className="flex text-yellow-400 mb-4 gap-1">
                        {[...Array(5)].map((_, i) => <Star key={`1-${i}`} size={16} fill="currentColor" stroke="none" />)}
                      </div>
                      <p className="italic text-gray-700 font-sans text-base leading-relaxed mb-6 flex-1">"Very professional service provided. But not recommended for amateur trekker. 15 minutes Hike has to complete to reach the resort. Not recommended for Old and Child family members. Otherwise good location for adventure and camping"</p>
                      <div>
                        <h4 className="font-serif font-bold text-lg text-black">Kabir</h4>
                        <span className="text-sm font-sans text-gray-500">Stayed Oct 2025</span>
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-[0_4px_25px_rgb(0,0,0,0.06)] p-8 border border-gray-50 flex flex-col text-left hover:-translate-y-1 transition duration-300 relative group">
                      <div className="absolute top-6 right-6 text-tan opacity-30 group-hover:opacity-100 transition duration-300">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
                      </div>
                      <div className="flex text-yellow-400 mb-4 gap-1">
                         {[...Array(5)].map((_, i) => <Star key={`2-${i}`} size={16} fill="currentColor" stroke="none" />)}
                      </div>
                      <p className="italic text-gray-700 font-sans text-base leading-relaxed mb-6 flex-1">"The service is exceptional. My family loved the Guided Nature Trail. This place is a sanctuary for anyone looking to escape city noise."</p>
                      <div>
                        <h4 className="font-serif font-bold text-lg text-black">Michael Chen</h4>
                        <span className="text-sm font-sans text-gray-500">Stayed Sep 2025</span>
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-[0_4px_25px_rgb(0,0,0,0.06)] p-8 border border-gray-50 flex flex-col text-left hover:-translate-y-1 transition duration-300 relative group hidden md:flex">
                       <div className="absolute top-6 right-6 text-tan opacity-30 group-hover:opacity-100 transition duration-300">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
                      </div>
                      <div className="flex text-yellow-400 mb-4 gap-1">
                        {[...Array(5)].map((_, i) => <Star key={`3-${i}`} size={16} fill="currentColor" stroke="none" />)}
                      </div>
                      <p className="italic text-gray-700 font-sans text-base leading-relaxed mb-6 flex-1">"Incredible. The hilltop swimming pool and sunrise views from our cabin were surreal. We are absolutely coming back next year."</p>
                      <div>
                        <h4 className="font-serif font-bold text-lg text-black">Emily Davis</h4>
                        <span className="text-sm font-sans text-gray-500">Stayed Aug 2025</span>
                      </div>
                    </div>

                  </div>
                  
                  <button className="hidden md:block absolute -right-12 top-1/2 -translate-y-1/2 p-3 text-gray-300 hover:text-black transition z-10 bg-white rounded-full shadow-md">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                {/* Dots */}
                <div className="flex justify-center gap-2 mt-8">
                  <div className="w-2.5 h-2.5 rounded-full bg-forest"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-200"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-200"></div>
                </div>
              </div>
            </section>
          </>
        ) : (
          <div className="w-full min-h-screen bg-gray-50 py-16 px-6">
            <div className="max-w-6xl mx-auto">
              <div className="flex justify-between items-center mb-12">
                <h1 className="text-4xl md:text-5xl font-serif text-black font-bold">All Accommodations</h1>
                <button 
                  onClick={() => setCurrentView('home')}
                  className="flex items-center gap-2 text-forest hover:text-black font-semibold transition"
                >
                  <ChevronLeft size={20} /> Back to Home
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {accommodationsData.map((room) => (
                  <div key={room.id} className="bg-white rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col hover:-translate-y-1 transition-transform duration-300">
                    <img src={room.image} alt={room.name} className="w-full h-56 object-cover rounded-xl mb-6" />
                    <h3 className="text-2xl font-serif font-bold text-black mb-2">{room.name}</h3>
                    <p className="text-gray-600 font-sans mb-6 leading-relaxed flex-1 text-sm">{room.description}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-forest font-bold text-xl">
                        {room.price}
                      </span>
                      <button onClick={() => setSelectedRoom(room)} className="bg-tan text-forest font-bold px-5 py-2 rounded-full text-sm hover:bg-[#d6aa7c] transition">View Details</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        </main>

        {/* Footer Section */}
        <footer className="w-full bg-forest text-white/90 border-t-[6px] border-tan font-sans py-16">
          <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
            
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Quick links</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-tan transition">Home</a></li>
                <li><a href="#" className="hover:text-tan transition">About Us</a></li>
                <li><a href="#" className="hover:text-tan transition">Accommodation</a></li>
                <li><a href="tel:01334-324697" className="hover:text-tan transition">Call</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-6">Full contact</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <Phone size={16} className="text-tan" />
                  <span>01334324697</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={16} className="text-tan" />
                  <span>Email: wsho@gmail.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <Globe size={16} className="text-tan" />
                  <span>Wildwoodbiosod.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-6">Address</h4>
              <div className="flex items-start gap-3 text-sm mb-6">
                <MapPin size={18} className="text-tan shrink-0 mt-0.5" />
                <span className="leading-relaxed">Champataly,Lama,Bandarban-4640</span>
              </div>
              <div className="flex items-center gap-3">
                <a href="https://www.facebook.com/wildwoodresort1" target="_blank" rel="noopener noreferrer" className="bg-white text-forest p-1.5 rounded-full hover:bg-tan transition"><Facebook size={16} fill="currentColor" stroke="none" /></a>
                <a href="#" className="bg-white text-forest p-1.5 rounded-full hover:bg-tan transition"><Instagram size={16} /></a>
                <a href="#" className="bg-white text-forest p-1.5 rounded-full hover:bg-tan transition"><Twitter size={16} fill="currentColor" stroke="none" /></a>
              </div>
            </div>

          </div>
          <div className="max-w-6xl mx-auto px-8 mt-16 text-center text-xs text-white/50">
            &copy; {new Date().getFullYear()} Wildwood Resort. All rights reserved.
          </div>
        </footer>

        {/* Detail Modal */}
        {selectedRoom && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
              <button 
                onClick={() => setSelectedRoom(null)}
                className="absolute right-4 top-4 bg-white/80 backdrop-blur text-black p-2 rounded-full hover:bg-gray-100 transition z-10 shadow-sm"
              >
                <X size={24} />
              </button>
              
              <div className="w-full h-64 md:h-96 relative">
                <img src={selectedRoom.image} alt={selectedRoom.name} className="w-full h-full object-cover rounded-t-3xl" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-6 left-8">
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2 shadow-sm">{selectedRoom.name}</h2>
                  <span className="text-white text-xl font-bold font-sans">
                    {selectedRoom.price}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  
                  <div className="lg:col-span-2">
                    <h3 className="text-2xl font-serif font-bold text-black mb-4 border-b border-gray-100 pb-2">Description</h3>
                    <p className="text-gray-700 font-sans leading-relaxed mb-8">{selectedRoom.description}</p>
                    
                    {selectedRoom.gallery && selectedRoom.gallery.length > 0 && (
                      <>
                        <h3 className="text-2xl font-serif font-bold text-black mb-4 border-b border-gray-100 pb-2">Gallery</h3>
                        <div className="grid grid-cols-2 bg-gray-50 rounded-2xl gap-3 p-3 mb-8">
                          {selectedRoom.gallery.map((img, idx) => (
                            <img key={idx} src={img} className="w-full h-32 md:h-48 object-cover rounded-xl shadow-sm hover:opacity-90 transition" alt="gallery" />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-black mb-4 border-b border-gray-100 pb-2">Amenities</h3>
                    <ul className="space-y-3 mb-10">
                      {selectedRoom.amenities?.map((amenity, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-gray-700 font-sans">
                          <Star size={16} className="text-forest" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <a 
                      href="https://docs.google.com/forms/d/e/1FAIpQLSfb-qQuVIwoIbue7sT5JjfFpc-E9hP5y4bbz3XhXN8k6mOEIg/viewform?usp=publish-editor"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center bg-forest text-white font-bold py-4 rounded-full text-lg hover:bg-[#1b5c32] hover:shadow-lg transition-all hover:-translate-y-1"
                    >
                      Book Your Stay
                    </a>
                  </div>

                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
