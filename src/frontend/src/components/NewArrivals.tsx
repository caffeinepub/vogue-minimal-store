import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import type { Product } from "../backend.d";
import { useGetAllProducts } from "../hooks/useQueries";

const productGradients = [
  "linear-gradient(135deg, oklch(0.75 0.06 80) 0%, oklch(0.60 0.08 60) 100%)",
  "linear-gradient(135deg, oklch(0.45 0.04 270) 0%, oklch(0.62 0.07 250) 100%)",
  "linear-gradient(135deg, oklch(0.55 0.05 160) 0%, oklch(0.70 0.07 145) 100%)",
  "linear-gradient(135deg, oklch(0.60 0.06 20) 0%, oklch(0.75 0.08 35) 100%)",
];

const fallbackProducts = [
  {
    id: "f1",
    name: "Silk Slip Dress",
    priceCents: 28900,
    category: "Women",
    isOnSale: false,
  },
  {
    id: "f2",
    name: "Tailored Wool Blazer",
    priceCents: 45000,
    category: "Men",
    isOnSale: false,
  },
  {
    id: "f3",
    name: "Linen Wide-Leg Trousers",
    priceCents: 19500,
    category: "Women",
    isOnSale: true,
  },
  {
    id: "f4",
    name: "Classic Oxford Shirt",
    priceCents: 14900,
    category: "Men",
    isOnSale: false,
  },
];

function formatPrice(cents: bigint | number) {
  const num = typeof cents === "bigint" ? Number(cents) : cents;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(num / 100);
}

type DisplayProduct = {
  id: string | bigint;
  name: string;
  priceCents: bigint | number;
  category: string;
  isOnSale: boolean;
};

function ProductCard({
  product,
  index,
}: { product: DisplayProduct; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group cursor-pointer"
      data-ocid={`arrivals.item.${index + 1}`}
    >
      <div
        className="relative overflow-hidden mb-4"
        style={{ aspectRatio: "3/4" }}
      >
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
          style={{
            background: productGradients[index % productGradients.length],
          }}
        />
        {product.isOnSale && (
          <span className="absolute top-3 left-3 bg-foreground text-primary-foreground font-sans text-[10px] font-medium tracking-[0.1em] uppercase px-2 py-1">
            Sale
          </span>
        )}
      </div>
      <div>
        {product.category && (
          <p className="font-sans text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-1">
            {product.category}
          </p>
        )}
        <h3 className="font-sans text-sm font-medium text-foreground mb-1.5">
          {product.name}
        </h3>
        <p className="font-sans text-sm text-muted-foreground">
          {formatPrice(product.priceCents)}
        </p>
      </div>
    </motion.div>
  );
}

export default function NewArrivals() {
  const { data: products, isLoading } = useGetAllProducts();

  const backendProducts: DisplayProduct[] = (products ?? []).map(
    (p: Product) => ({
      id: p.id,
      name: p.name,
      priceCents: p.priceCents,
      category: p.category,
      isOnSale: p.isOnSale,
    }),
  );

  const displayProducts: DisplayProduct[] =
    backendProducts.length > 0 ? backendProducts.slice(0, 4) : fallbackProducts;

  return (
    <section id="arrivals" className="py-20 bg-secondary">
      <div className="max-w-[1160px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-10"
        >
          <h2 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-foreground">
            New Arrivals
          </h2>
          <a
            href="#collections"
            className="font-sans text-xs tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            View All
          </a>
        </motion.div>

        {isLoading ? (
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            data-ocid="arrivals.loading_state"
          >
            {Array.from({ length: 4 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
              <div key={i}>
                <Skeleton
                  className="w-full mb-4"
                  style={{ aspectRatio: "3/4" }}
                />
                <Skeleton className="h-3 w-16 mb-2" />
                <Skeleton className="h-4 w-32 mb-1.5" />
                <Skeleton className="h-3 w-20" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {displayProducts.map((product, i) => (
              <ProductCard
                key={String(product.id)}
                product={product}
                index={i}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
