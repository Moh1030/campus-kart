import { motion } from "framer-motion";
import ProductGallery from "../components/sections/ProductGallery";
import SellerCard from "../components/sections/SellerCard";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import useScrollAnimation from "../hooks/useScrollAnimation";

const SIMILAR_ITEMS = [
  {
    title: "Bose QuietComfort 45",
    price: "₹15,000",
    location: "North Campus",
    time: "Yesterday",
    category: "Electronics",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBX1tcRDCDitwEjFbFIdW-gA3m2XUL4QP6QRQLPXKqlNTuI14sSEJmyavb8wuTehe24jC5y2vqm14FnPLaYg_P65FAQaa1inszzZWaCxO67bo0Kucxk52YC789h4SoPjn06N3S9DbNQGib9hugjChCXcyIsYQNrSe1SI8m8fOh6BeO6G1jjvYqaI9f2_14yJ4kB9b3mUkLbSY8bG8_OLTqp4UN1_pzf-gzjFL3OebAe-NQrHKm4VEmAh6LHUBC0AQpBCUsnbwNcQ3s",
  },
  {
    title: "Logitech G-Pro Wireless",
    price: "₹4,200",
    location: "Hostal 7",
    time: "3 days ago",
    category: "Gaming",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrIaeHFCw3Vt9iEpToBU3kklDbHbgtxEnKFob3olkj2N2o7K8waJ8rpT_MCqyFJQIp_qB7YcuV5ZGqWGwtZfWXJUpRh8Nnhw8V1mGMQEKbgBF8YXByTm3CREDyRxJ33DmQpsnxZItP03gyNnXg_200Sve71i1zkfgpM0hZMa0gInUwY4lPOMvUh5ja1N0RfY6w6z3g5CG5UpQfMXsiia3J1b5y6AdiVybPT__K3xjVicqNa_oM1IkEVvU_q3ilSK5SRmj0f9DwfdU",
  },
  {
    title: "AirPods Pro (2nd Gen)",
    price: "₹12,900",
    location: "Main Gate",
    time: "Just now",
    category: "Electronics",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDE4l111Sdq-j4JmPfZSrdPHAko32p0148WYQqKM_DcYQiTP3_yFEjgseXVr7WaW83o4F5kMcDIS_iXmc_TeXlzYK3J6To2XlrYdfnM7l1gZNf-NxNKaBOqOBOysZnlDdzLGGgKcR8iF77AhChkZxWmaLB0kf3CAWO0jPuyHbzBQrMYDYtP4_UvGaZwqh99V6Zf7P3bi5z8OvmBCuGzeohNEihVtQtNt72r7btZqS3MpvvjqjbQlZN15r1nxTktq9QBEArzbxNN8Cs",
  },
  {
    title: "Marshall Major IV",
    price: "₹7,500",
    location: "Engineering Block",
    time: "5 hours ago",
    category: "Electronics",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJV5jpi7J5P9oNN4_TitRfhzcyeWVE-Yop7albQuS9f61TU--io8N_ie-GfKn8XCvOlN6sg1F8S4a4_uvcatwRAmZzecplqYvmFYeUJU60Efi4h3KNuDibPV7sC3MRedpXuRwbrpCaQqSVpzny8OK0dxxVda6KtGny6n2cSp5p-_zKXlpQWm-aGtF0jXrRQfMZMpza1hhoNHviDzGUIhpQhEYy2U5D2wUFlerXEqfXYG6HMNHWW_EvDlPPTdy2qZfrMV0SayzVEKs",
  },
];

/**
 * ProductDetail Page — Matches Stitch "Product Detail - Desktop" screen.
 * Breadcrumbs, gallery, product info, seller card, similar items.
 */
export default function ProductDetail() {
  const { ref: similarRef, isVisible: similarVisible } = useScrollAnimation();

  return (
    <main className="max-w-[1280px] mx-auto px-[48px] py-[32px]">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-[4px] text-[14px] leading-[20px] text-on-surface-variant mb-[24px]">
        <a href="/" className="hover:text-primary">Home</a>
        <Icon name="chevron_right" size={16} />
        <a href="/search" className="hover:text-primary">Electronics</a>
        <Icon name="chevron_right" size={16} />
        <span className="font-bold text-on-surface">
          Sony WH-1000XM4 Headphones
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px]">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <ProductGallery />
        </div>

        {/* Product Info + Seller */}
        <div className="lg:col-span-5 flex flex-col gap-[24px]">
          {/* Info Card */}
          <div className="bg-white rounded-2xl p-[32px] shadow-md border border-surface-container">
            <div className="flex justify-between items-start mb-[16px]">
              <div>
                <Badge variant="condition" icon="verified" className="mb-[8px]">
                  Like New
                </Badge>
                <h1 className="font-bold text-[32px] leading-[40px] tracking-[-0.01em] text-on-surface mb-[4px]">
                  Sony WH-1000XM4 Wireless Headphones
                </h1>
                <p className="text-on-surface-variant">
                  Posted 2 hours ago in{" "}
                  <span className="text-primary font-semibold">Electronics</span>
                </p>
              </div>
            </div>

            {/* Price */}
            <div className="mb-[24px]">
              <span className="font-bold text-[36px] text-primary">₹18,500</span>
              <span className="text-on-surface-variant line-through ml-[16px]">
                ₹24,990
              </span>
              <span className="ml-[8px] text-on-tertiary-fixed-variant font-bold">
                25% OFF
              </span>
            </div>

            {/* Description */}
            <div className="space-y-[16px] mb-[32px]">
              <h3 className="font-semibold text-[20px] leading-[28px]">Description</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Selling my Sony WH-1000XM4s. I've used them for less than 3
                months, exclusively for studying in the library. Condition is
                10/10 with no scratches or wear on the pads. Comes with the
                original carrying case, USB-C cable, and 3.5mm jack. Noise
                cancellation is still top-tier. Selling because I upgraded to
                earbuds for the gym.
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-[8px] pt-[8px]">
                <span className="bg-surface-container px-[16px] py-1.5 rounded-full text-[14px] leading-[20px] flex items-center gap-[4px]">
                  <Icon name="local_shipping" size={18} /> Campus Pickup
                </span>
                <span className="bg-surface-container px-[16px] py-1.5 rounded-full text-[14px] leading-[20px] flex items-center gap-[4px]">
                  <Icon name="payments" size={18} /> UPI Accepted
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-[16px]">
              <Button variant="secondary" size="lg" className="shadow-sm">
                <Icon name="chat" /> Chat with Seller
              </Button>
              <button className="border-2 border-primary text-primary py-4 rounded-xl font-bold hover:bg-primary-fixed transition-all active:scale-95 cursor-pointer">
                Make an Offer
              </button>
            </div>
          </div>

          {/* Seller Card */}
          <SellerCard />
        </div>
      </div>

      {/* Similar Items */}
      <section className="mt-[32px]" ref={similarRef}>
        <div className="flex items-center justify-between mb-[24px]">
          <h2 className="font-bold text-[32px] leading-[40px] tracking-[-0.01em]">
            Similar Items
          </h2>
          <a
            href="#"
            className="text-primary font-bold hover:underline flex items-center gap-[4px]"
          >
            View all <Icon name="arrow_forward" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[24px]">
          {SIMILAR_ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              initial={{ opacity: 0, y: 20 }}
              animate={similarVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="aspect-square relative overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  src={item.image}
                  alt={item.title}
                />
                <div className="absolute top-[8px] left-[8px] bg-white/90 backdrop-blur-md px-[8px] py-1 rounded-full text-[10px] font-bold uppercase text-primary">
                  {item.category}
                </div>
              </div>
              <div className="p-[16px]">
                <h4 className="font-semibold text-[16px] leading-[24px] mb-1 line-clamp-1">
                  {item.title}
                </h4>
                <p className="text-primary font-bold text-[20px] leading-[24px]">
                  {item.price}
                </p>
                <div className="flex items-center justify-between mt-[8px] text-on-surface-variant text-[14px] leading-[20px]">
                  <span className="flex items-center gap-[4px]">
                    <Icon name="location_on" size={16} /> {item.location}
                  </span>
                  <span>{item.time}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
