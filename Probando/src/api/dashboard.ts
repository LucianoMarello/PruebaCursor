import { api } from "@/utils/api";
import {
  DashboardMetrics,
  SalesData,
  TopProduct,
  RecentActivity,
} from "@/types/dashboard";
import { ordersApi } from "./orders";
import { productsApi } from "./products";

export const dashboardApi = {
  getMetrics: async (): Promise<DashboardMetrics> => {
    await new Promise((resolve) => setTimeout(resolve, 400));

    // Simular cálculos de métricas
    const ordersResponse = await ordersApi.getOrders(1, 1000);
    const productsResponse = await productsApi.getProducts(1, 1000);

    const orders = ordersResponse.orders;
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const pendingOrders = orders.filter((o) => o.status === "pending").length;
    const lowStockProducts = productsResponse.products.filter(
      (p) => p.stock < 10
    ).length;

    return {
      totalRevenue,
      revenueChange: 12.5,
      totalOrders: orders.length,
      ordersChange: 8.3,
      totalProducts: productsResponse.total,
      productsChange: 5.2,
      totalCustomers: Math.floor(orders.length * 0.7),
      customersChange: 15.0,
      pendingOrders,
      lowStockProducts,
    };
  },

  getSalesData: async (days: number = 30): Promise<SalesData[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const data: SalesData[] = [];
    const now = new Date();

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);

      // Simular datos de ventas
      const sales = Math.floor(Math.random() * 5000) + 1000;
      const orders = Math.floor(Math.random() * 20) + 5;

      data.push({
        date: date.toISOString().split("T")[0],
        sales,
        orders,
      });
    }

    return data;
  },

  getTopProducts: async (limit: number = 10): Promise<TopProduct[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const products: TopProduct[] = [];

    for (let i = 1; i <= limit; i++) {
      products.push({
        id: `product-${i}`,
        name: `Product ${i}`,
        sales: Math.floor(Math.random() * 500) + 50,
        revenue: Math.floor(Math.random() * 10000) + 1000,
      });
    }

    return products.sort((a, b) => b.revenue - a.revenue);
  },

  getRecentActivity: async (limit: number = 10): Promise<RecentActivity[]> => {
    await new Promise((resolve) => setTimeout(resolve, 200));

    const activities: RecentActivity[] = [];
    const types: Array<"order" | "product" | "customer"> = [
      "order",
      "product",
      "customer",
    ];
    const actions = ["created", "updated", "deleted", "status_changed"];

    for (let i = 0; i < limit; i++) {
      const type = types[Math.floor(Math.random() * types.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];

      activities.push({
        id: `activity-${i}`,
        type,
        action,
        description: `${action} ${type}`,
        timestamp: new Date(
          Date.now() - Math.random() * 24 * 60 * 60 * 1000
        ).toISOString(),
      });
    }

    return activities.sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  },
};
