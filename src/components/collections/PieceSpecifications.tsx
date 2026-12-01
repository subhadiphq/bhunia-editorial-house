import { specificationScopes } from "@/lib/piece-contract";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { DepartmentSlug, Piece } from "@/lib/collections";
import { measurementValue, validMeasurements } from "@/lib/piece-presentation";

export function PieceSpecifications({
  piece,
  department,
}: {
  piece: Piece | null;
  department: DepartmentSlug;
}) {
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const specs = piece?.specifications?.department === department ? piece.specifications : undefined;
  const measurements = validMeasurements(specs?.measurements);
  const chart =
    specs?.department === "footwear"
      ? (specs.sizeChart?.filter(
          (row) => row.size.trim() && Number.isFinite(row.footLengthCm) && row.footLengthCm > 0,
        ) ?? [])
      : [];
  const rows: [string, string | undefined][] = [];
  if (specs) {
    if (specs.department === "men" || specs.department === "women")
      rows.push(
        ["Available sizes", specs.sizes?.filter((size) => size.trim()).join(" / ")],
        ["Fit / silhouette", specs.silhouette],
        ["Fit notes", specs.fitNotes],
        ["Model information", specs.modelInformation],
      );
    if (specs.department === "bags")
      rows.push(
        ["Strap / carry details", specs.carry],
        ["Capacity / storage", specs.capacity],
        ["Pockets / compartments", specs.compartments],
        ["Weight", specs.weight],
        ["Hardware", specs.hardware],
        ["Materials", specs.materials],
      );
    if (specs.department === "accessories")
      rows.push(
        ["Material / finish", specs.materialFinish],
        ["Function", specs.function],
        ["Compatibility", specs.compatibility],
      );
    if (specs.department === "footwear")
      rows.push(
        ["Foot measurement guidance", specs.measurementGuidance],
        ["Fit", specs.fit],
        ["Sole", specs.sole],
        ["Upper", specs.upper],
        ["Construction", specs.construction],
      );
    rows.push([
      department === "men" || department === "women" ? "Garment care" : "Care",
      specs.care ?? piece?.care,
    ]);
  }
  const supplied = rows.filter(([, value]) => value?.trim());
  if (piece && !supplied.length && !measurements.length && !chart.length && !piece.fitOrDimensions)
    return null;
  return (
    <section className="shell border-t py-14 md:py-24" aria-labelledby="piece-specifications">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="eyebrow text-muted-foreground tracking-normal">04 / Specifications</p>
          <h2 id="piece-specifications" className="mt-4 font-serif text-3xl font-light md:text-5xl">
            {department === "men" || department === "women"
              ? "Fit & sizing"
              : department === "footwear"
                ? "Fit & footwear sizing"
                : "Dimensions & details"}
          </h2>
        </div>
        {(measurements.length > 0 || chart.length > 0) && (
          <div className="flex border" role="group" aria-label="Measurement unit">
            {(["cm", "in"] as const).map((value) => (
              <Button
                key={value}
                variant={unit === value ? "secondary" : "ghost"}
                className="h-11 rounded-none"
                aria-pressed={unit === value}
                onClick={() => setUnit(value)}
              >
                {value === "in" ? "inch" : value}
              </Button>
            ))}
          </div>
        )}
      </div>
      {!piece ? (
        <>
          <p className="caption mt-6 max-w-lg text-muted-foreground tracking-normal">
            No specifications supplied. The following information awaits approval; no sizes or
            measurement values are implied.
          </p>
          <dl className="mt-10 grid gap-x-12 md:grid-cols-2">
            {specificationScopes[department].map((label) => (
              <div
                key={label}
                className="flex flex-wrap justify-between gap-3 border-t py-5 text-sm"
              >
                <dt>{label}</dt>
                <dd className="text-muted-foreground">Not supplied</dd>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          <dl>
            {supplied.map(([label, value]) => (
              <div key={label} className="border-t py-5 text-sm leading-7">
                <dt className="text-muted-foreground">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            {piece.fitOrDimensions && (
              <div className="border-t py-5 text-sm leading-7">
                <dt className="text-muted-foreground">Fit / dimensions</dt>
                <dd>{piece.fitOrDimensions}</dd>
              </div>
            )}
          </dl>
          <div aria-live="polite">
            {measurements.length > 0 && (
              <table className="w-full text-left text-sm">
                <caption className="caption pb-4 text-left tracking-normal">
                  {department === "men" || department === "women"
                    ? "Garment measurements"
                    : "Dimensions"}{" "}
                  ({unit})
                </caption>
                <thead>
                  <tr className="border-b">
                    <th scope="col" className="py-3 font-normal">
                      Measurement
                    </th>
                    <th scope="col" className="py-3 text-right font-normal">
                      {unit}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {measurements.map((m) => (
                    <tr key={m.label} className="border-b">
                      <th scope="row" className="py-4 font-normal">
                        {m.label}
                      </th>
                      <td className="py-4 text-right">{measurementValue(m.cm, unit)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {chart.length > 0 && (
              <table className="mt-6 w-full text-left text-sm">
                <caption className="caption pb-4 text-left tracking-normal">
                  Size chart · Foot length ({unit})
                </caption>
                <thead>
                  <tr className="border-b">
                    <th scope="col" className="py-3 font-normal">
                      Size
                    </th>
                    <th scope="col" className="py-3 text-right font-normal">
                      Foot length ({unit})
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {chart.map((row) => (
                    <tr key={row.size} className="border-b">
                      <th scope="row" className="py-4 font-normal">
                        {row.size}
                      </th>
                      <td className="py-4 text-right">
                        {measurementValue(row.footLengthCm, unit)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
