import Icon from "../ui/Icon";
import Avatar from "../ui/Avatar";

/**
 * SellerCard — Seller info card from Stitch Product Detail page.
 * Avatar, name, rating stars, member since, ads posted, safety tip.
 */
export default function SellerCard() {
  return (
    <div className="space-y-[24px]">
      {/* Seller Info */}
      <div className="bg-white rounded-2xl p-[24px] shadow-md border border-surface-container">
        <div className="flex items-center gap-[16px] mb-[16px]">
          <div className="relative">
            <Avatar
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHyYvAOcvjI_a7a5WrIlVTU4tAiwCssQI4QBvIeXDj5WQXfIYR6sUZ636qs85Y16EP3nmD1w3YaHM95cFxWy3V-pEd1zeS-FB8woYoSlnlX610Nbe71j-xpdZhnCxc7IV_IL-X2fkQ2om4FmKa0jrFY4h3GyxzgvjCwGNK6eUWvOmsIZbEPoZCyFa2POslchUcHDeoLiGx-jvdAyeEXMQ9bjYC7f6CHaF8MWhPP3xi8M8cSR7Sb4F9WvnPzU8tRQU1-1dTA3JNW10"
              alt="Arjun Sharma"
              size="lg"
            />
            <div className="absolute bottom-0 right-0 bg-primary w-4 h-4 rounded-full border-2 border-white flex items-center justify-center">
              <Icon name="check" size={10} filled className="text-white" />
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-[20px] leading-[28px] text-on-surface">
              Arjun Sharma
            </h4>
            <div className="flex items-center gap-[4px] text-[14px] leading-[20px] text-on-surface-variant">
              <span className="flex items-center text-[#FFD700]">
                {[1, 2, 3, 4].map((i) => (
                  <Icon key={i} name="star" size={16} filled />
                ))}
                <Icon name="star_half" size={16} />
              </span>
              <span>4.8 (24 ratings)</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-[8px] border-t border-surface-container pt-[16px]">
          <div className="text-center">
            <p className="text-[12px] leading-[16px] font-semibold text-on-surface-variant uppercase tracking-wider">
              Member Since
            </p>
            <p className="font-semibold">Aug 2022</p>
          </div>
          <div className="text-center border-l border-surface-container">
            <p className="text-[12px] leading-[16px] font-semibold text-on-surface-variant uppercase tracking-wider">
              Ads Posted
            </p>
            <p className="font-semibold">12 Sold</p>
          </div>
        </div>
        <button className="w-full mt-[16px] text-primary font-bold text-[14px] leading-[20px] hover:underline cursor-pointer">
          View Seller Profile
        </button>
      </div>

      {/* Safety Tip */}
      <div className="bg-primary-fixed/30 rounded-2xl p-[16px] flex items-start gap-[16px]">
        <Icon name="shield" className="text-primary-container" />
        <div>
          <p className="text-[14px] leading-[20px] font-semibold text-primary">
            Safety Tip
          </p>
          <p className="text-[14px] leading-[20px] text-on-surface-variant">
            Always meet in public campus areas (like the library or food court)
            for transactions.
          </p>
        </div>
      </div>
    </div>
  );
}
