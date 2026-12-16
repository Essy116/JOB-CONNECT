import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-3 h-4 w-4" />

      <Input
        placeholder="Search jobs..."
        className="pl-10"
      />
    </div>
  );
};

export default SearchBar;