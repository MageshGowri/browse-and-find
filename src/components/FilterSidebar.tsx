import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";

interface FilterSidebarProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  categories: string[];
  priceRange: [number, number];
  minRating: number;
  inStock: boolean;
}

const categories = ["Electronics", "Audio", "Wearables", "Computers", "Accessories"];

export const FilterSidebar = ({ onFilterChange }: FilterSidebarProps) => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [minRating, setMinRating] = useState<number>(0);
  const [inStock, setInStock] = useState(false);

  const handleCategoryChange = (category: string, checked: boolean) => {
    const newCategories = checked
      ? [...selectedCategories, category]
      : selectedCategories.filter((c) => c !== category);
    
    setSelectedCategories(newCategories);
    onFilterChange({
      categories: newCategories,
      priceRange,
      minRating,
      inStock,
    });
  };

  const handlePriceChange = (value: number[]) => {
    const newRange: [number, number] = [value[0], value[1]];
    setPriceRange(newRange);
    onFilterChange({
      categories: selectedCategories,
      priceRange: newRange,
      minRating,
      inStock,
    });
  };

  const handleRatingChange = (value: number[]) => {
    setMinRating(value[0]);
    onFilterChange({
      categories: selectedCategories,
      priceRange,
      minRating: value[0],
      inStock,
    });
  };

  const handleStockChange = (checked: boolean) => {
    setInStock(checked);
    onFilterChange({
      categories: selectedCategories,
      priceRange,
      minRating,
      inStock: checked,
    });
  };

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle className="text-xl">Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold mb-3 text-foreground">Categories</h3>
          <div className="space-y-3">
            {categories.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={category}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={(checked) =>
                    handleCategoryChange(category, checked as boolean)
                  }
                />
                <Label
                  htmlFor={category}
                  className="text-sm cursor-pointer text-foreground"
                >
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="font-semibold mb-3 text-foreground">Price Range</h3>
          <Slider
            value={priceRange}
            onValueChange={handlePriceChange}
            max={2000}
            step={50}
            className="mb-2"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="font-semibold mb-3 text-foreground">Minimum Rating</h3>
          <Slider
            value={[minRating]}
            onValueChange={handleRatingChange}
            max={5}
            step={0.5}
            className="mb-2"
          />
          <div className="text-sm text-muted-foreground">
            {minRating} stars and above
          </div>
        </div>

        <Separator />

        <div className="flex items-center space-x-2">
          <Checkbox
            id="inStock"
            checked={inStock}
            onCheckedChange={handleStockChange}
          />
          <Label htmlFor="inStock" className="text-sm cursor-pointer text-foreground">
            In Stock Only
          </Label>
        </div>
      </CardContent>
    </Card>
  );
};
