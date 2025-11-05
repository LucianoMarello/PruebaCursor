import { Order } from "@/types/order";
import { formatCurrency, formatDate } from "@/utils/format";
import { OrderStatusBadge } from "./OrderStatusBadge";

interface OrderDetailProps {
  order: Order;
  onStatusChange?: (status: string) => void;
}

export const OrderDetail = ({ order, onStatusChange }: OrderDetailProps) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {order.orderNumber}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Creado: {formatDate(order.createdAt)}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Información del Cliente
          </h3>
          <div className="space-y-2">
            <p className="text-sm">
              <span className="font-medium text-gray-700 dark:text-gray-300">
                Nombre:
              </span>{" "}
              <span className="text-gray-900 dark:text-white">
                {order.customerName}
              </span>
            </p>
            <p className="text-sm">
              <span className="font-medium text-gray-700 dark:text-gray-300">
                Email:
              </span>{" "}
              <span className="text-gray-900 dark:text-white">
                {order.customerEmail}
              </span>
            </p>
            <p className="text-sm">
              <span className="font-medium text-gray-700 dark:text-gray-300">
                Dirección:
              </span>{" "}
              <span className="text-gray-900 dark:text-white">
                {order.shippingAddress}
              </span>
            </p>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Resumen
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">
                Subtotal:
              </span>
              <span className="font-medium text-gray-900 dark:text-white">
                {formatCurrency(order.total)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
              <span className="text-lg font-semibold text-gray-900 dark:text-white">
                Total:
              </span>
              <span className="text-lg font-bold text-primary-600">
                {formatCurrency(order.total)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Productos
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Producto
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Cantidad
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Precio
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Subtotal
                </th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-100 dark:border-gray-800"
                >
                  <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                    {item.productName}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-gray-600 dark:text-gray-400">
                    {item.quantity}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-gray-600 dark:text-gray-400">
                    {formatCurrency(item.price)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right font-medium text-gray-900 dark:text-white">
                    {formatCurrency(item.subtotal)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
