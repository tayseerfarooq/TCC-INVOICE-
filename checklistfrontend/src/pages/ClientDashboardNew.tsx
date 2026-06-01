import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Clock,
  FileText,
  ArrowRight,
  Circle,
  Sparkles,
  TrendingUp,
  AlertCircle,
  PauseCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import ClientPortalLayout from "@/components/ClientPortalLayout";
import { apiFetch, getUserInfo, isLoggedIn } from "@/lib/api";

interface Milestone {
  id: string;
  title: string;
  isCompleted: boolean;
  isCurrent: boolean;
}

interface Service {
  id: string;
  title: string;
  status: string;
  progress: number;
  tasks: Milestone[];
}

/* ─── helpers ─── */
const statusMeta: Record<
  string,
  { label: string; color: string; bg: string; icon: typeof TrendingUp; dotColor: string }
> = {
  COMPLETED: {
    label: "Completed",
    color: "text-emerald-700 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800",
    icon: CheckCircle2,
    dotColor: "bg-emerald-500",
  },
  IN_PROGRESS: {
    label: "In Progress",
    color: "text-blue-700 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800",
    icon: TrendingUp,
    dotColor: "bg-blue-500",
  },
  OPEN: {
    label: "Open",
    color: "text-slate-600 dark:text-slate-400",
    bg: "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700",
    icon: AlertCircle,
    dotColor: "bg-slate-400",
  },
  ON_HOLD: {
    label: "On Hold",
    color: "text-amber-700 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800",
    icon: PauseCircle,
    dotColor: "bg-amber-500",
  },
};

const getMeta = (status: string) =>
  statusMeta[status] ?? statusMeta["OPEN"];

/* ─── Progress ring ─── */
const ProgressRing = ({
  value,
  size = 56,
  stroke = 4,
  color = "#3b82f6",
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
}) => {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    /* Wrapper keeps text outside the rotated SVG */
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 absolute inset-0">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-border" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          stroke={color}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.8s ease" }}
        />
      </svg>
      {/* Text sits outside SVG — no rotation applied */}
      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-bold text-foreground">
        {value}%
      </span>
    </div>
  );
};

/* ─── ServiceCard ─── */
const ServiceCard = ({
  service,
  onClick,
}: {
  service: Service;
  onClick: () => void;
}) => {
  const meta = getMeta(service.status);
  const StatusIcon = meta.icon;

  const progressColors: Record<string, string> = {
    COMPLETED: "#10b981",
    IN_PROGRESS: "#3b82f6",
    OPEN: "#94a3b8",
    ON_HOLD: "#f59e0b",
  };
  const ringColor = progressColors[service.status] ?? "#94a3b8";

  const completedCount = service.tasks.filter((t) => t.isCompleted).length;
  const totalCount = service.tasks.length;

  return (
    <button
      onClick={onClick}
      className="group w-full text-left bg-card border border-border rounded-2xl p-6
                 hover:border-accent/40 hover:shadow-xl hover:shadow-black/5
                 hover:-translate-y-1 transition-all duration-300 focus:outline-none
                 focus-visible:ring-2 focus-visible:ring-accent"
    >
      {/* Top row: title + status badge */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <h3 className="text-base font-semibold text-foreground leading-snug group-hover:text-accent transition-colors duration-200">
          {service.title}
        </h3>
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border shrink-0 ${meta.bg} ${meta.color}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${meta.dotColor}`} />
          {meta.label}
        </span>
      </div>

      {/* Progress row */}
      <div className="flex items-center gap-4 mb-5">
        <ProgressRing value={service.progress} color={ringColor} />

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground mb-1">
            {completedCount} of {totalCount} milestones done
          </p>
          <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${service.progress}%`, backgroundColor: ringColor }}
            />
          </div>
        </div>
      </div>

      {/* Milestones mini list */}
      {service.tasks.length > 0 && (
        <div className="space-y-2 mb-5">
          {service.tasks.slice(0, 3).map((m) => (
            <div key={m.id} className="flex items-center gap-2.5 text-sm">
              {m.isCompleted ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              ) : m.isCurrent ? (
                <Clock className="h-4 w-4 text-blue-500 shrink-0 animate-pulse" />
              ) : (
                <Circle className="h-4 w-4 text-muted-foreground/40 shrink-0" />
              )}
              <span
                className={`truncate ${
                  m.isCompleted
                    ? "text-muted-foreground line-through"
                    : m.isCurrent
                    ? "text-foreground font-medium"
                    : "text-muted-foreground"
                }`}
              >
                {m.title}
              </span>
            </div>
          ))}
          {service.tasks.length > 3 && (
            <p className="text-xs text-muted-foreground pl-6">
              +{service.tasks.length - 3} more milestones
            </p>
          )}
        </div>
      )}

      {/* CTA row */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className="text-xs text-muted-foreground flex items-center gap-1">
          <StatusIcon className="h-3.5 w-3.5" />
          {meta.label}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent group-hover:gap-2 transition-all duration-200">
          View details
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </button>
  );
};

/* ─── Main Page ─── */
const ClientDashboardNew = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const userInfo = getUserInfo();

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/client-login");
      return;
    }
    fetchServices();
  }, [navigate]);

  const fetchServices = async () => {
    try {
      const response = await apiFetch("/services");
      if (response.ok) {
        const data = await response.json();
        setServices(data.data || []);
      } else {
        toast({ title: "Error", description: "Failed to load services.", variant: "destructive" });
      }
    } catch {
      toast({ title: "Error", description: "Unable to connect. Please try again.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleServiceClick = (id: string) => navigate(`/client-timeline/${id}`);

  /* Loading */
  if (isLoading) {
    return (
      <ClientPortalLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center space-y-3">
            <div className="animate-spin rounded-full h-9 w-9 border-b-2 border-accent mx-auto" />
            <p className="text-sm text-muted-foreground">Loading your services…</p>
          </div>
        </div>
      </ClientPortalLayout>
    );
  }

  const inProgress = services.filter((s) => s.status === "IN_PROGRESS").length;
  const completed = services.filter((s) => s.status === "COMPLETED").length;

  return (
    <ClientPortalLayout>
      <div className="space-y-8">

        {/* ── Welcome banner ── */}
        <div className="relative rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-accent/8 via-background to-background p-7">
          {/* decorative blobs */}
          <div className="pointer-events-none absolute -top-10 -right-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-12 h-12 rounded-2xl bg-accent/15 border border-accent/20 flex items-center justify-center shrink-0">
              <Sparkles className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Welcome back, {userInfo?.name || "Client"}!
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                Here's an overview of your compliance services and their current status.
              </p>
            </div>

            {/* Quick stats */}
            <div className="sm:ml-auto flex gap-4 shrink-0">
              <div className="text-center px-4 py-2 rounded-xl bg-background border border-border">
                <p className="text-2xl font-bold text-foreground">{services.length}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
              <div className="text-center px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800">
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{inProgress}</p>
                <p className="text-xs text-blue-600/70 dark:text-blue-400/70">Active</p>
              </div>
              <div className="text-center px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800">
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{completed}</p>
                <p className="text-xs text-emerald-600/70 dark:text-emerald-400/70">Done</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Services ── */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-foreground">Your Services</h2>
            <Badge variant="secondary" className="text-xs">
              {services.length} {services.length === 1 ? "service" : "services"}
            </Badge>
          </div>

          {services.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-muted/20 flex flex-col items-center justify-center py-20 px-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-5">
                <FileText className="h-7 w-7 text-muted-foreground" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">No Services Yet</h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                You don't have any active services yet. Contact us to get started.
              </p>
              <Button size="sm" className="mt-6 bg-accent hover:bg-accent/90 text-white" onClick={() => navigate("/contact")}>
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {services.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onClick={() => handleServiceClick(service.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </ClientPortalLayout>
  );
};

export default ClientDashboardNew;