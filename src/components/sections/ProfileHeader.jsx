import Avatar from "../ui/Avatar";
import Icon from "../ui/Icon";
import Button from "../ui/Button";

/**
 * ProfileHeader — User profile card from Stitch My Account page.
 * Photo, name, university, stats (Active Ads, Items Sold, Rating), action buttons.
 */
export default function ProfileHeader() {
  return (
    <section className="bg-white rounded-xl listing-card-shadow p-[32px] mb-[32px] border border-surface-container">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-[32px]">
        {/* Avatar */}
        <div className="relative">
          <Avatar
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDD0k-ntetoOqZAPIy_c0320GR2ok3XQY-y1ADYRgRrvWq2sA5E7e7kbxg4LW5Tcz-70YNboejAxxIxjuVotX6AQsHG5AyypxIVIrGUZV5VY2SuZi77a7dZKDxCl5s73y50lHLkh-Q33c3r_-3MlECpzUNbo4sNduNXpJbuPFo-kguweo0fC-Oml_FQWH43vWnw8-gOVJm9hnvnF1IpB5oe2F1ZKoXsIz6sZkjzIVdfR2njbPMXi8V0KnwrAPxFdf0K6X0kQYff9Q"
            alt="Arjun Sharma"
            size="xl"
            className="border-4 border-primary-fixed"
          />
          <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg border-2 border-white cursor-pointer">
            <Icon name="edit" size={18} />
          </button>
        </div>

        {/* Info */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="font-bold text-[32px] leading-[40px] tracking-[-0.01em] mb-[4px]">
            Arjun Sharma
          </h1>
          <p className="text-on-surface-variant text-[16px] leading-[24px] mb-[16px]">
            Economics Senior • Stanford University
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center md:justify-start gap-[24px] mt-[16px]">
            <div className="text-center bg-surface-container-low px-[24px] py-[8px] rounded-lg min-w-[100px]">
              <span className="block font-bold text-primary text-[32px] leading-[40px]">
                12
              </span>
              <span className="text-[12px] leading-[16px] font-semibold text-on-surface-variant uppercase tracking-wider">
                Active Ads
              </span>
            </div>
            <div className="text-center bg-surface-container-low px-[24px] py-[8px] rounded-lg min-w-[100px]">
              <span className="block font-bold text-secondary text-[32px] leading-[40px]">
                48
              </span>
              <span className="text-[12px] leading-[16px] font-semibold text-on-surface-variant uppercase tracking-wider">
                Items Sold
              </span>
            </div>
            <div className="text-center bg-surface-container-low px-[24px] py-[8px] rounded-lg min-w-[100px]">
              <span className="block font-bold text-tertiary text-[32px] leading-[40px]">
                4.9
              </span>
              <span className="text-[12px] leading-[16px] font-semibold text-on-surface-variant uppercase tracking-wider">
                Rating
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-[8px] w-full md:w-auto">
          <Button variant="primary" className="justify-center">
            <Icon name="settings" /> Account Settings
          </Button>
          <Button variant="outline" className="justify-center">
            <Icon name="share" /> Share Profile
          </Button>
        </div>
      </div>
    </section>
  );
}
