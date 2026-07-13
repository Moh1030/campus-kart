import { Clock, MapPin } from "lucide-react";
import { formatDistance } from "../../../utils/formatDistance";

export default function ListingFooter({ hostel, time, distance }) {
  return (
    <div className="flex items-center justify-between border-t pt-3 text-xs text-gray-500">
      <div className="flex items-center gap-1">
        <MapPin size={14} />

        <span>{hostel}</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1">
          <Clock size={14} />

          {time}
        </span>

        {distance != null && <span>{formatDistance(distance)}</span>}
      </div>
    </div>
  );
}
