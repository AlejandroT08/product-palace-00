import { createFileRoute } from "@tanstack/react-router";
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VPC Non-Published Knowledge Tracker" },
      {
        name: "description",
        content:
          "Register, edit and review non-published knowledge products developed within VPC/IDB.",
      },
      { property: "og:title", content: "VPC Non-Published Knowledge Tracker" },
      {
        property: "og:description",
        content:
          "Register, edit and review non-published knowledge products developed within VPC/IDB.",
      },
    ],
  }),
  component: Index,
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

function StepCard({
  step,
  icon: Icon,
  title,
  description,
  children,
}: {
  step: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#0b2a4a]/5">
          <Icon className="h-6 w-6 text-[#0b2a4a]" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0b2a4a]/70">
            {step}
          </p>
          <h2 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">{title}</h2>
          <p className="mt-1 text-sm text-slate-600">{description}</p>
        </div>
      </div>
      <div className="mt-auto space-y-3">{children}</div>
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* Hero / description */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <span className="inline-block rounded-full bg-[#0b2a4a]/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0b2a4a]">
              VPC / IDB
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              Register and explore VPC's non-published knowledge products
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              A single place for VPC/IDB teams to <strong>upload</strong> the knowledge
              products they are producing and to <strong>consult</strong> what already
              exists in the divisional repository — even before it's formally published.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="rounded-xl bg-white p-4 shadow-sm">
              <Upload className="h-5 w-5 text-[#0b2a4a]" />
              <p className="mt-3 text-sm font-semibold text-slate-900">Upload</p>
              <p className="text-xs text-slate-500">Register your product</p>
            </div>
            <div className="rounded-xl bg-white p-4 shadow-sm">
              <Search className="h-5 w-5 text-[#0b2a4a]" />
              <p className="mt-3 text-sm font-semibold text-slate-900">Consult</p>
              <p className="text-xs text-slate-500">Browse the repository</p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <StepCard
            step="Step 1"
            icon={Upload}
            title="Register knowledge products"
            description="Add a new product to the tracker or update one you already registered."
          >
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
          </StepCard>

          <StepCard
            step="Step 2"
            icon={Search}
            title="Review the VPC repository"
            description="See the products already uploaded and captured across the division."
          >
            <ActionRow
              icon={LayoutDashboard}
              title="Power BI Dashboard"
              description="View analytics and browse the repository"
              primary
            />
          </StepCard>
        </div>

        {/* Feedback — de-emphasized */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-white/60 px-5 py-4 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <MessageSquareHeart className="h-5 w-5 shrink-0 text-slate-500" />
            <p className="text-sm text-slate-600">
              Have suggestions to improve this tool? We'd love to hear from you.
            </p>
          </div>
          <button
            type="button"
            className="text-sm font-semibold text-[#0b2a4a] underline underline-offset-4 hover:opacity-80"
          >
            Share feedback
          </button>
        </div>
      </main>
    </div>
  );
}
