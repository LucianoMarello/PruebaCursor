import { api } from "@/utils/api";
import {
  Product,
  ProductFormData,
  ProductFilters,
  ProductListResponse,
} from "@/types/product";

// Mock data generator
const generateMockProducts = (): Product[] => {
  const categories = ["Electronics", "Clothing", "Food", "Books", "Home"];
  const products: Product[] = [];

  for (let i = 1; i <= 50; i++) {
    products.push({
      id: `product-${i}`,
      name: `Product ${i}`,
      description: `Description for product ${i}`,
      price: Math.floor(Math.random() * 1000) + 10,
      stock: Math.floor(Math.random() * 100),
      category: categories[Math.floor(Math.random() * categories.length)],
      image: `https://via.placeholder.com/300?text=Product+${i}`,
      status: Math.random() > 0.3 ? "active" : "inactive",
      createdAt: new Date(
        Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
      ).toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }

  return products;
};

let mockProducts = generateMockProducts();

export const productsApi = {
  getProducts: async (
    page: number = 1,
    limit: number = 10,
    filters?: ProductFilters
  ): Promise<ProductListResponse> => {
    // Simular delay de API
    await new Promise((resolve) => setTimeout(resolve, 300));

    let filtered = [...mockProducts];

    // Aplicar filtros
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          p.description.toLowerCase().includes(search)
      );
    }

    if (filters?.category) {
      filtered = filtered.filter((p) => p.category === filters.category);
    }

    if (filters?.status) {
      filtered = filtered.filter((p) => p.status === filters.status);
    }

    if (filters?.minPrice) {
      filtered = filtered.filter((p) => p.price >= filters.minPrice!);
    }

    if (filters?.maxPrice) {
      filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
    }

    // Ordenar
    if (filters?.sortBy) {
      filtered.sort((a, b) => {
        const aVal = a[filters.sortBy as keyof Product];
        const bVal = b[filters.sortBy as keyof Product];

        if (typeof aVal === "string" && typeof bVal === "string") {
          return filters.sortOrder === "desc"
            ? bVal.localeCompare(aVal)
            : aVal.localeCompare(bVal);
        }

        if (typeof aVal === "number" && typeof bVal === "number") {
          return filters.sortOrder === "desc" ? bVal - aVal : aVal - bVal;
        }

        return 0;
      });
    }

    const start = (page - 1) * limit;
    const end = start + limit;
    const paginated = filtered.slice(start, end);

    return {
      products: paginated,
      total: filtered.length,
      page,
      limit,
      totalPages: Math.ceil(filtered.length / limit),
    };
  },

  getProduct: async (id: string): Promise<Product> => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const product = mockProducts.find((p) => p.id === id);
    if (!product) throw new Error("Product not found");
    return product;
  },

  createProduct: async (data: ProductFormData): Promise<Product> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const newProduct: Product = {
      id: `product-${Date.now()}`,
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockProducts.unshift(newProduct);
    return newProduct;
  },

  updateProduct: async (
    id: string,
    data: Partial<ProductFormData>
  ): Promise<Product> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const index = mockProducts.findIndex((p) => p.id === id);
    if (index === -1) throw new Error("Product not found");

    mockProducts[index] = {
      ...mockProducts[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    return mockProducts[index];
  },

  deleteProduct: async (id: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    mockProducts = mockProducts.filter((p) => p.id !== id);
  },
};
