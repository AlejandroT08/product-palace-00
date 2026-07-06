import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FilePlus2,
  FileEdit,
  LayoutDashboard,
  MessageSquareHeart,
  BookOpen,
  ArrowRight,
  Upload,
  Search,
} from "lucide-react";

export const Route = createFileRoute("/v1")({
  head: () => ({
    meta: [
      { title: "VPC Knowledge Tracker — Propuesta 1" },
      {
        name: "description",
        content:
          "Propuesta 1: diseño horizontal con hero de dos columnas para registrar y consultar productos de conocimiento VPC/IDB.",
      },
    ],
  }),
  component: V1,
});

function Header() {
  return (
    <header className="bg-[#0b2a4a] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-wider text-white/70">IDB</p>
            <h1 className="truncate text-sm font-semibold sm:text-base">
              VPC Non-Published Knowledge Tracker
            </h1>
          </div>
        </div>
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-amber-400 text-xs font-bold text-[#0b2a4a]">
          DG
        </div>
      </div>
    </header>
  );
}

function ActionRow({
  icon: Icon,
  title,
  description,
  primary = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  primary?: boolean;
}) {
  return (
    <button
      type="button"
      className={`group flex w-full items-center gap-4 rounded-xl border p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
        primary
          ? "border-[#0b2a4a] bg-[#0b2a4a] text-white"
          : "border-slate-200 bg-white text-slate-800"
      }`}
    >
      <div
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${
          primary ? "bg-white/10" : "bg-slate-100"
        }`}
      >
        <Icon className={`h-5 w-5 ${primary ? "text-white" : "text-[#0b2a4a]"}`} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold sm:text-base">{title}</p>
        <p className={`text-xs sm:text-sm ${primary ? "text-white/80" : "text-slate-500"}`}>
          {description}
        </p>
      </div>
      <ArrowRight
        className={`h-4 w-4 shrink-0 transition group-hover:translate-x-1 ${
          primary ? "text-white/80" : "text-slate-400"
        }`}
      />
    </button>
  );
}

function MiniCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#0b2a4a]/5">
        <Icon className="h-5 w-5 text-[#0b2a4a]" />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function V1() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
        {/* Hero horizontal */}
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <span className="inline-block rounded-full bg-[#0b2a4a]/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0b2a4a]">
              VPC / IDB
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Upload and explore VPC knowledge products
            </h2>
            <p className="mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
              This tool helps VPC/IDB teams <strong>register</strong> the knowledge products they are producing and <strong>consult</strong> what already exists in the divisional repository — even before it is formally published.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <MiniCard
              icon={Upload}
              title="Register products"
              description="Add new products or edit existing registrations"
            />
            <MiniCard
              icon={Search}
              title="Consult repository"
              description="Browse the dashboard and previously uploaded products"
            />
          </div>
        </div>

        {/* Step 1 */}
        <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#0b2a4a] text-white">
              <span className="text-lg font-bold">1</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 sm:text-xl">Register knowledge products</h3>
              <p className="text-sm text-slate-600">
                Add a new product to the tracker or update one already registered.
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <ActionRow
              icon={FilePlus2}
              title="New Knowledge Product"
              description="Register a new knowledge product"
              primary
            />
            <ActionRow
              icon={FileEdit}
              title="Edit Products"
              description="Update or complete previously registered products"
            />
          </div>
        </section>

        {/* Step 2 */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#0b2a4a] text-white">
              <span className="text-lg font-bold">2</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 sm:text-xl">Review the VPC repository</h3>
              <p className="text-sm text-slate-600">
                See the products already uploaded and captured across the division.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <ActionRow
              icon={LayoutDashboard}
              title="Power BI Dashboard"
              description="View analytics and browse the repository"
              primary
            />
          </div>
        </section>

        {/* Feedback — de-emphasized */}
        <div className="mt-10 flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-4 text-sm text-slate-500">
          <MessageSquareHeart className="h-4 w-4 shrink-0" />
          <span>Have suggestions?</span>
          <button type="button" className="font-semibold text-[#0b2a4a] underline underline-offset-4 hover:opacity-80">
            Share feedback
          </button>
        </div>

        {/* Cross-link to other proposal */}
        <div className="mt-6 text-center">
          <Link
            to="/v2"
            className="text-sm font-medium text-[#0b2a4a] underline underline-offset-4 hover:opacity-80"
          >
            Ver propuesta 2 (vertical)
          </Link>
        </div>
      </main>
    </div>
  );
}
