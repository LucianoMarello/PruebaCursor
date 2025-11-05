import { useState } from "react";
import { ProductFilters as ProductFiltersType } from "@/types/product";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface ProductFiltersProps {
  filters: ProductFiltersType;
  onFiltersChange: (filters: ProductFiltersType) => void;
  categories: string[];
}

export const ProductFilters = ({
  filters,
  onFiltersChange,
  categories,
}: ProductFiltersProps) => {
  const [localFilters, setLocalFilters] = useState<ProductFiltersType>(filters);

  const handleChange = (key: keyof ProductFiltersType, value: any) => {
    const newFilters = { ...localFilters, [key]: value || undefined };
    setLocalFilters(newFilters);
  };

  const handleApply = () => {
    onFiltersChange({ ...localFilters });
  };

  const handleReset = () => {
    const resetFilters: ProductFiltersType = {};
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  return (
    <div className="card mb-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Filtros
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          type="text"
          label="Buscar"
          placeholder="Nombre o descripción..."
          value={localFilters.search || ""}
          onChange={(e) => handleChange("search", e.target.value)}
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Categoría
          </label>
          <select
            className="input"
            value={localFilters.category || ""}
            onChange={(e) => handleChange("category", e.target.value)}
          >
            <option value="">Todas</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Estado
          </label>
          <select
            className="input"
            value={localFilters.status || ""}
            onChange={(e) =>
              handleChange("status", e.target.value as "active" | "inactive")
            }
          >
            <option value="">Todos</option>
            <option value="active">Activo</option>
            <option value="inactive">Inactivo</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Ordenar por
          </label>
          <select
            className="input"
            value={localFilters.sortBy || ""}
            onChange={(e) => handleChange("sortBy", e.target.value)}
          >
            <option value="">Sin ordenar</option>
            <option value="name">Nombre</option>
            <option value="price">Precio</option>
            <option value="stock">Stock</option>
            <option value="createdAt">Fecha</option>
          </select>
        </div>
      </div>
      <div className="flex gap-2 mt-4">
        <Button onClick={handleApply}>Aplicar Filtros</Button>
        <Button variant="outline" onClick={handleReset}>
          Limpiar
        </Button>
      </div>
    </div>
  );
};
