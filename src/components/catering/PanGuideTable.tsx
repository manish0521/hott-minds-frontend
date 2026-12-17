import { PAN_GUIDE, PAN_SIZES } from "@/constants/catering";

/** How many pans of each dish to order for common party sizes. */
export default function PanGuideTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[28rem] border-collapse text-left">
        <caption className="sr-only">
          Pans of each dish by guest count. A half pan serves {PAN_SIZES.half.min}–
          {PAN_SIZES.half.max} guests and a full pan serves {PAN_SIZES.full.min}–
          {PAN_SIZES.full.max}.
        </caption>
        <thead>
          <tr className="border-foreground border-b-2">
            <th scope="col" className="py-3 pr-4 text-xs font-semibold tracking-[0.16em] uppercase">
              Guests
            </th>
            <th scope="col" className="px-4 py-3 text-xs font-semibold tracking-[0.16em] uppercase">
              Full pans per dish
            </th>
            <th scope="col" className="py-3 pl-4 text-xs font-semibold tracking-[0.16em] uppercase">
              Or half pans per dish
            </th>
          </tr>
        </thead>
        <tbody>
          {PAN_GUIDE.map((row) => (
            <tr key={row.guests} className="border-b">
              <th scope="row" className="font-display py-4 pr-4 text-3xl font-normal tabular-nums">
                {row.guests}
              </th>
              <td className="px-4 py-4 text-lg tabular-nums">{row.fullPans}</td>
              <td className="py-4 pl-4 text-lg tabular-nums">{row.halfPans}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
