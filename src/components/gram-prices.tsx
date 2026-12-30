import { Note } from "@/components/parts";
import { T } from "@/components/t";
import { formatEgpFixed } from "@/lib/money";
import type { OrderRow } from "@/lib/types";

/**
 * The gold (21K) and silver prices per gram an order was sold at, for the Orders list and an order's
 * page. 21K is the master price; "≈" marks one worked out from 24K or 18K lines. Nothing shows for a
 * price the order does not have, or when the server does not send them.
 */
export function GramPrices({ order, className }: { order: Pick<OrderRow, "goldPrice21Piastres" | "goldPriceApprox" | "silverPricePiastres">; className?: string }) {
  const gold = order.goldPrice21Piastres ?? null;
  const silver = order.silverPricePiastres ?? null;
  if (gold === null && silver === null) return null;
  return (
    <>
      {gold !== null ? (
        <Note className={className}>
          <T>Gold 21K / g</T> <span className="num">{order.goldPriceApprox ? "≈ " : ""}{formatEgpFixed(gold)}</span>
        </Note>
      ) : null}
      {silver !== null ? (
        <Note className={className}>
          <T>Silver / g</T> <span className="num">{formatEgpFixed(silver)}</span>
        </Note>
      ) : null}
    </>
  );
}
