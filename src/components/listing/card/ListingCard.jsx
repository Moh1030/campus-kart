import { Link } from "react-router-dom";

import Card from "../../ui/Card";

import ListingImage from "./ListingImage";
import ListingInfo from "./ListingInfo";
import ListingFooter from "./ListingFooter";

import { getTimeAgo } from "../../../utils/formatTime";

export default function ListingCard({ listing }) {
  const {
    id,
    title,
    category,
    price,
    originalPrice,
    hostelBlock,
    createdAt,
    sold,
    imageUrls,
    imageUrl,
    distance,
  } = listing;

  return (
    <Link to={`/listing/${id}`} className="group block">
      <Card padding={false} className="overflow-hidden">
        <ListingImage
          image={imageUrls?.[0] || imageUrl}
          title={title}
          sold={sold}
        />

        <div className="space-y-4 p-4">
          <ListingInfo
            title={title}
            category={category}
            price={price}
            originalPrice={originalPrice}
          />

          <ListingFooter
            hostel={hostelBlock}
            time={getTimeAgo(createdAt)}
            distance={distance}
          />
        </div>
      </Card>
    </Link>
  );
}
