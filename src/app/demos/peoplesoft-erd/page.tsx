import { Container, Section, SectionHeading } from "@/components/ui/container";
import { PageHeader } from "@/components/layout/page-header";
import { MermaidErd } from "@/components/diagrams/mermaid-erd";
import { PeopleSoftTableCard } from "@/components/diagrams/peoplesoft-table-card";
import {
  peopleSoftErdMermaid,
  peopleSoftErdRelationships,
  peopleSoftErdTables,
} from "@/data/peoplesoft-erd";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "PeopleSoft ERD Demo",
  description:
    "Demo entity-relationship diagram for PeopleSoft HCM tables: PS_JOB, PS_DEPT_TBL, and PS_LOCATION_TBL.",
  path: "/demos/peoplesoft-erd",
});

export default function PeopleSoftErdDemoPage() {
  return (
    <>
      <PageHeader
        title="PeopleSoft ERD Demo"
        description="A simplified PeopleSoft HCM example showing one main transactional table (Job Data) and two reference tables (Department and Location). For learning and demo purposes only — not a full data dictionary."
      />

      <Section>
        <Container>
          <SectionHeading
            title="Entity Relationship Diagram"
            subtitle="PS_JOB holds employee job assignments. Department and location details are stored in separate reference tables and joined by foreign keys."
          />
          <MermaidErd chart={peopleSoftErdMermaid} title="PeopleSoft Job, Department, and Location ERD" />
        </Container>
      </Section>

      <Section alt>
        <Container>
          <SectionHeading title="Relationships" subtitle="How the three tables connect in a typical HCM query." />
          <div className="grid gap-4 md:grid-cols-2">
            {peopleSoftErdRelationships.map((relationship) => (
              <div
                key={`${relationship.from}-${relationship.to}`}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <p className="font-mono text-sm font-semibold text-slate-900">
                  {relationship.from} → {relationship.to}
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div>
                    <dt className="font-medium text-slate-700">Join keys</dt>
                    <dd className="mt-0.5 font-mono text-slate-600">{relationship.keys}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-slate-700">Cardinality</dt>
                    <dd className="mt-0.5 text-slate-600">{relationship.cardinality}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            title="Table Definitions"
            subtitle="Key columns only. PeopleSoft uses effective dating (EFFDT) on most tables, so the same DEPTID or LOCATION can change over time."
          />
          <div className="grid gap-6 lg:grid-cols-1">
            {peopleSoftErdTables.map((table) => (
              <PeopleSoftTableCard key={table.name} table={table} />
            ))}
          </div>
        </Container>
      </Section>

      <Section alt>
        <Container>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
            <p className="font-semibold">Demo note</p>
            <p className="mt-2 leading-relaxed">
              This diagram shows a small slice of PeopleSoft HCM. Real implementations also use SETID,
              effective-dated joins, translate tables, and many more related records (compensation, reports-to,
              position data, and so on).
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
