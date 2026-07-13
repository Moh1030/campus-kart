import { Search } from "lucide-react";
import Input from "../../ui/Input";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full">
      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <Input
        value={value}
        onChange={onChange}
        placeholder="Search books, cycles, electronics..."
        className="pl-11"
      />
    </div>
  );
}
