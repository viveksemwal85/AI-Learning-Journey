import type { PeopleSoftTable } from "@/data/peoplesoft-erd";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface PeopleSoftTableCardProps {
  table: PeopleSoftTable;
}

const roleLabels: Record<PeopleSoftTable["role"], { label: string; variant: "blue" | "slate" }> = {
  main: { label: "Main table", variant: "blue" },
  reference: { label: "Reference table", variant: "slate" },
};

export function PeopleSoftTableCard({ table }: PeopleSoftTableCardProps) {
  const role = roleLabels[table.role];

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <CardTitle className="font-mono text-base">{table.name}</CardTitle>
          <Badge variant={role.variant}>{role.label}</Badge>
        </div>
        <p className="text-sm font-medium text-slate-700">{table.label}</p>
        <CardDescription>{table.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[320px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-2 pr-3 font-medium">Column</th>
                <th className="py-2 pr-3 font-medium">Type</th>
                <th className="py-2 pr-3 font-medium">Key</th>
                <th className="py-2 font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              {table.columns.map((column) => (
                <tr key={column.name} className="border-b border-slate-100 last:border-0">
                  <td className="py-2 pr-3 font-mono text-xs text-slate-900">{column.name}</td>
                  <td className="py-2 pr-3 font-mono text-xs text-slate-600">{column.type}</td>
                  <td className="py-2 pr-3">
                    {column.key ? (
                      <Badge variant={column.key === "PK" ? "blue" : "amber"}>{column.key}</Badge>
                    ) : (
                      <span className="text-slate-300">—</span>
                    )}
                  </td>
                  <td className="py-2 text-slate-600">{column.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
