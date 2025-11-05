import { api } from "@/utils/api";
import { Order, OrderStatus, OrderListResponse } from "@/types/order";

// Mock data generator
const generateMockOrders = (): Order[] => {
  const statuses: OrderStatus[] = [
    "pending",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
  ];
  const orders: Order[] = [];

  for (let i = 1; i <= 100; i++) {
    const itemCount = Math.floor(Math.random() * 5) + 1;
    const items = Array.from({ length: itemCount }, (_, idx) => ({
      id: `item-${i}-${idx}`,
      productId: `product-${Math.floor(Math.random() * 50) + 1}`,
      productName: `Product ${Math.floor(Math.random() * 50) + 1}`,
      quantity: Math.floor(Math.random() * 5) + 1,
      price: Math.floor(Math.random() * 100) + 10,
      subtotal: 0,
    }));

    items.forEach((item) => {
      item.subtotal = item.quantity * item.price;
    });

    const total = items.reduce((sum, item) => sum + item.subtotal, 0);

    orders.push({
      id: `order-${i}`,
      orderNumber: `ORD-${String(i).padStart(6, "0")}`,
      customerName: `Customer ${i}`,
      customerEmail: `customer${i}@example.com`,
      items,
      total,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      shippingAddress: `Address ${i}, City, Country`,
      createdAt: new Date(
        Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000
      ).toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }

  return orders.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
};

let mockOrders = generateMockOrders();

export const ordersApi = {
  getOrders: async (
    page: number = 1,
    limit: number = 10,
    filters?: { status?: OrderStatus; search?: string }
  ): Promise<OrderListResponse> => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    let filtered = [...mockOrders];

    if (filters?.status) {
      filtered = filtered.filter((o) => o.status === filters.status);
    }

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(
        (o) =>
          o.orderNumber.toLowerCase().includes(search) ||
          o.customerName.toLowerCase().includes(search) ||
          o.customerEmail.toLowerCase().includes(search)
      );
    }

    const start = (page - 1) * limit;
    const end = start + limit;
    const paginated = filtered.slice(start, end);

    return {
      orders: paginated,
      total: filtered.length,
      page,
      limit,
      totalPages: Math.ceil(filtered.length / limit),
    };
  },

  getOrder: async (id: string): Promise<Order> => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const order = mockOrders.find((o) => o.id === id);
    if (!order) throw new Error("Order not found");
    return order;
  },

  updateOrderStatus: async (
    id: string,
    status: OrderStatus
  ): Promise<Order> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const index = mockOrders.findIndex((o) => o.id === id);
    if (index === -1) throw new Error("Order not found");

    mockOrders[index] = {
      ...mockOrders[index],
      status,
      updatedAt: new Date().toISOString(),
    };

    return mockOrders[index];
  },

  exportOrders: async (): Promise<Blob> => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Simular exportación CSV
    const headers = [
      "Order Number",
      "Customer",
      "Email",
      "Total",
      "Status",
      "Date",
    ];
    const rows = mockOrders.map((order) => [
      order.orderNumber,
      order.customerName,
      order.customerEmail,
      order.total.toString(),
      order.status,
      order.createdAt,
    ]);

    const csv = [headers.join(","), ...rows.map((row) => row.join(","))].join(
      "\n"
    );
    return new Blob([csv], { type: "text/csv" });
  },
};
