import { motion } from "framer-motion";
import { formatCurrency, formatNumber, formatPercentage } from "@/utils/format";

interface MetricsCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ReactNode;
  format?: "currency" | "number" | "percentage";
}

export const MetricsCard = ({
  title,
  value,
  change,
  icon,
  format = "number",
}: MetricsCardProps) => {
  const formatValue = (val: string | number) => {
    if (typeof val === "string") return val;
    switch (format) {
      case "currency":
        return formatCurrency(val);
      case "number":
        return formatNumber(val);
      case "percentage":
        return formatPercentage(val);
      default:
        return val.toString();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {formatValue(value)}
          </p>
          {change !== undefined && (
            <div className="flex items-center gap-1">
              <span
                className={`text-sm font-medium ${
                  change >= 0
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {change >= 0 ? "↑" : "↓"} {formatPercentage(Math.abs(change))}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                vs mes anterior
              </span>
            </div>
          )}
        </div>
        <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
          {icon}
        </div>
      </div>
    </motion.div>
  );
};
