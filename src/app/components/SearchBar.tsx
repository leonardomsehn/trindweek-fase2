'use client';

import { Search } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  defaultValue?: string;
  className?: string;
}

const SearchBar = ({ 
  placeholder = "Descreva o talento que você procura...", 
  onSearch,
  defaultValue = "",
  className = ""
}: SearchBarProps) => {
  const [query, setQuery] = useState(defaultValue);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      if (onSearch) {
        onSearch(query);
      } else {
        router.push(`/results?q=${encodeURIComponent(query)}`);
      }
    }
  };

  return (
    <form onSubmit={handleSearch} className={`w-full ${className}`}>
      <div className="relative group">
        <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-fast h-5 w-5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-16 pr-6 py-5 bg-card border-2 border-border rounded-xl text-foreground placeholder:text-text-muted focus:outline-none focus:border-primary transition-smooth text-lg hover:border-muted-foreground"
        />
      </div>
    </form>
  );
};

export default SearchBar;
