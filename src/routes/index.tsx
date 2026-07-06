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
    <div className="min-h-screen bg-white">
      <Header />

      <main className="mx-auto max-w-2xl px-6 py-10 sm:py-14">
        <div className="text-center">
          <span className="inline-block rounded-full bg-[#0b2a4a]/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0b2a4a]">
            VPC / IDB
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            Upload and explore VPC knowledge products
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-slate-600 sm:text-lg">
            This tool helps VPC/IDB teams <strong>register</strong> the knowledge products they are producing and <strong>consult</strong> what already exists in the divisional repository — even before it is formally published.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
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

          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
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
        </div>

        {/* Feedback — de-emphasized */}
        <div className="mt-10 flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-4 text-sm text-slate-500">
          <MessageSquareHeart className="h-4 w-4 shrink-0" />
          <span>Have suggestions?</span>
          <button type="button" className="font-semibold text-[#0b2a4a] underline underline-offset-4 hover:opacity-80">
            Share feedback
          </button>
        </div>
      </main>
    </div>
  );
}
