import { useState } from "react";
import { useSelector } from "react-redux";
import ProfileHeader from "../components/sections/ProfileHeader";
import ProductCard from "../components/sections/ProductCard";
import ChatPanel from "../components/sections/ChatPanel";
import Icon from "../components/ui/Icon";

const TABS = [
  { id: "active", label: "Active Listings", icon: "shopping_bag" },
  { id: "sold", label: "Sold Items", icon: "check_circle" },
  { id: "messages", label: "Messages", icon: "forum", badge: 3 },
];

/**
 * MyAccount Page — Matches Stitch "My Account - Desktop" screen.
 * Profile header, tab bar, active/sold/messages content panels.
 */
export default function MyAccount() {
  const [activeTab, setActiveTab] = useState("active");
  const { userListings, soldItems } = useSelector((state) => state.listings);

  return (
    <main className="max-w-[1280px] mx-auto px-[48px] py-[32px]">
      {/* Profile Header */}
      <ProfileHeader />

      {/* Tab Bar */}
      <div className="flex border-b border-surface-container mb-[24px]">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`px-[32px] py-[16px] text-[16px] leading-[24px] transition-all flex items-center gap-[8px] cursor-pointer ${
              activeTab === tab.id
                ? "active-tab"
                : "text-on-surface-variant hover:text-primary"
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            <Icon name={tab.icon} />
            {tab.label}
            {tab.badge && (
              <span className="bg-error text-white text-[10px] px-1.5 py-0.5 rounded-full">
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Active Listings */}
      {activeTab === "active" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[24px]">
          {userListings.map((item) => (
            <ProductCard key={item.id} listing={item} variant="account" />
          ))}

          {/* Add New Listing Card */}
          <div className="bg-surface-container-low border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center p-[32px] hover:bg-surface-container transition-all cursor-pointer group">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-[16px] shadow-sm group-hover:scale-110 transition-transform">
              <Icon name="add" size={32} className="text-primary" />
            </div>
            <span className="font-semibold text-[20px] leading-[28px] text-on-surface-variant">
              Post New Ad
            </span>
            <p className="text-[14px] leading-[20px] text-outline text-center mt-[8px]">
              Turn your unused items into campus cash.
            </p>
          </div>
        </div>
      )}

      {/* Sold Items */}
      {activeTab === "sold" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[24px] opacity-80">
          {soldItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl overflow-hidden listing-card-shadow relative grayscale-[0.3]"
            >
              <div className="sold-ribbon">SOLD</div>
              <div className="relative aspect-square overflow-hidden">
                <div className="absolute inset-0 bg-on-surface/5 z-0" />
                <img
                  className="w-full h-full object-cover"
                  src={item.image}
                  alt={item.title}
                />
              </div>
              <div className="p-[16px] bg-surface-container-lowest">
                <h3 className="font-semibold text-[20px] leading-[28px] truncate text-outline">
                  {item.title}
                </h3>
                <div className="flex items-center justify-between mt-[8px]">
                  <span className="text-outline font-bold text-[20px] leading-[24px]">
                    {item.currency}{item.price}
                  </span>
                  <span className="text-[14px] leading-[20px] text-outline font-semibold">
                    {item.soldDate}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Messages */}
      {activeTab === "messages" && <ChatPanel />}
    </main>
  );
}
