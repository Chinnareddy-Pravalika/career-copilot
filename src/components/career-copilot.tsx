import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  Code2,
  FileText,
  FileUp,
  Lightbulb,
  MapPin,
  MessageCircleQuestion,
  MessagesSquare,
  Plus,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  UserRound,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl">
        <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">{description}</p>
      </div>
      {actions ? <div className="shrink-0">{actions}</div> : null}
    </div>
  );
}

function SectionHeading({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex min-h-7 items-center justify-between gap-3">
      <h2 className="font-display text-base font-semibold text-foreground">{title}</h2>
      {action}
    </div>
  );
}

function DemoNote({ children }: { children: ReactNode }) {
  return (
    <div className="mb-6 flex items-start gap-3 rounded-md border border-secondary-foreground/10 bg-secondary/55 px-4 py-3 text-sm leading-5 text-secondary-foreground">
      <Sparkles aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <p>{children}</p>
    </div>
  );
}

function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-lg border border-border bg-card p-5 ${className}`}>{children}</section>;
}

function SkillBar({ name, value, label }: { name: string; value: number; label?: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-medium text-foreground">{name}</span>
        <span className="shrink-0 text-muted-foreground">{label ?? `${value}%`}</span>
      </div>
      <Progress aria-label={`${name}: ${value}%`} value={value} />
    </div>
  );
}

const dashboardMetrics = [
  { label: "Applications", value: "12", detail: "Across internships & roles", icon: BriefcaseBusiness, color: "bg-secondary text-secondary-foreground" },
  { label: "Interviews", value: "3", detail: "One this week", icon: MessagesSquare, color: "bg-accent text-accent-foreground" },
  { label: "Resume score", value: "82", detail: "Up 6 points this month", icon: FileText, color: "bg-chart-2/10 text-chart-2" },
  { label: "Skills in progress", value: "4", detail: "Your learning plan", icon: Target, color: "bg-chart-4/15 text-foreground" },
];

const sampleActivities = [
  { title: "Resume reviewed", detail: "2 suggestions ready to explore", time: "Today, 9:42 AM", icon: FileText, color: "bg-secondary text-secondary-foreground" },
  { title: "Application updated", detail: "Product Analyst Intern · Linear", time: "Yesterday", icon: BriefcaseBusiness, color: "bg-accent text-accent-foreground" },
  { title: "Learning milestone", detail: "SQL fundamentals marked complete", time: "Monday", icon: BookOpen, color: "bg-chart-2/10 text-chart-2" },
];

export function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Good morning, Alex"
        description="A clear view of your career progress and the next steps toward your first role."
        actions={
          <Button asChild>
            <Link to="/resume-analyzer">
              <FileUp aria-hidden="true" />
              Upload a resume
            </Link>
          </Button>
        }
      />
      <DemoNote>Sample workspace data is shown throughout this preview.</DemoNote>

      <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <article key={metric.label} className="rounded-lg border border-border bg-card p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
                <p className="mt-2 font-display text-3xl font-bold text-foreground">{metric.value}</p>
              </div>
              <span className={`flex size-10 shrink-0 items-center justify-center rounded-md ${metric.color}`}>
                <metric.icon aria-hidden="true" className="size-5" />
              </span>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">{metric.detail}</p>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.9fr)]">
        <div className="space-y-6">
          <Panel>
            <SectionHeading
              title="Resume readiness"
              action={
                <Link className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline" to="/resume-analyzer">
                  View details <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              }
            />
            <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_210px] sm:items-center">
              <div>
                <p className="text-sm leading-6 text-muted-foreground">
                  Your sample resume review is in a strong place. A few targeted edits could make your impact clearer.
                </p>
                <div className="mt-5 space-y-4">
                  <SkillBar name="Overall score" value={82} label="82 / 100" />
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <p className="flex items-center gap-2 text-foreground"><CheckCircle2 className="size-4 text-chart-5" /> Clear structure</p>
                    <p className="flex items-center gap-2 text-foreground"><CheckCircle2 className="size-4 text-chart-5" /> Relevant skills</p>
                  </div>
                </div>
              </div>
              <div className="rounded-md bg-muted/70 p-4">
                <p className="text-sm font-semibold text-foreground">Next improvement</p>
                <p className="mt-2 text-sm leading-5 text-muted-foreground">Add measurable results to two project descriptions.</p>
                <Link className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary" to="/resume-analyzer">
                  Review suggestions <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </Panel>

          <Panel>
            <SectionHeading
              title="Recent activity"
              action={
                <Link className="text-sm font-medium text-primary hover:underline" to="/application-tracker">
                  All activity
                </Link>
              }
            />
            <div className="divide-y divide-border">
              {sampleActivities.map((activity) => (
                <div key={activity.title} className="flex items-center gap-3 py-4 first:pt-1 last:pb-1">
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${activity.color}`}>
                    <activity.icon aria-hidden="true" className="size-[18px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">{activity.title}</p>
                    <p className="mt-1 truncate text-sm text-muted-foreground">{activity.detail}</p>
                  </div>
                  <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">{activity.time}</span>
                </div>
              ))}
            </div>
          </Panel>

          <section>
            <SectionHeading title="Quick actions" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <QuickAction to="/job-matcher" icon={Target} title="Check job fit" detail="Compare a role to your skills" />
              <QuickAction to="/interview-preparation" icon={MessagesSquare} title="Practice interviews" detail="Explore sample questions" />
              <QuickAction to="/career-roadmap" icon={BookOpen} title="View your roadmap" detail="Plan your next milestones" />
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <Panel>
            <SectionHeading title="Profile overview" />
            <div className="flex items-center gap-3">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">AM</span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-foreground">Alex Morgan</p>
                <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><GraduationCapIcon /> Class of 2026</p>
              </div>
            </div>
            <div className="mt-5 space-y-3 border-t border-border pt-4 text-sm">
              <p className="flex items-center gap-2 text-muted-foreground"><MapPin className="size-4" /> Boston, MA</p>
              <p className="flex items-center gap-2 text-muted-foreground"><UserRound className="size-4" /> Business analytics</p>
            </div>
            <Link className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline" to="/career-roadmap">
              Career goals <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Panel>

          <Panel>
            <SectionHeading
              title="Skills overview"
              action={<Link className="text-sm font-medium text-primary hover:underline" to="/skill-gap-analysis">View gaps</Link>}
            />
            <div className="space-y-5">
              <SkillBar name="SQL" value={78} />
              <SkillBar name="Data visualization" value={68} />
              <SkillBar name="Communication" value={86} />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge variant="outline" className="bg-muted/60">4 skills in progress</Badge>
              <Badge variant="outline" className="bg-muted/60">2 new this month</Badge>
            </div>
          </Panel>

          <Panel className="border-chart-3/25 bg-accent/35">
            <div className="flex gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <TrendingUp aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="font-display text-sm font-semibold text-foreground">Your next focus</h2>
                <p className="mt-1 text-sm leading-5 text-muted-foreground">Build one portfolio project to strengthen your product analyst applications.</p>
                <Link className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-foreground" to="/career-roadmap">
                  See roadmap <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}

function QuickAction({
  to,
  icon: Icon,
  title,
  detail,
}: {
  to: "/job-matcher" | "/interview-preparation" | "/career-roadmap";
  icon: typeof Target;
  title: string;
  detail: string;
}) {
  return (
    <Link to={to} className="group flex min-h-[112px] items-start gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted/60">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
        <Icon aria-hidden="true" className="size-[18px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-foreground">{title}</span>
        <span className="mt-1 block text-xs leading-5 text-muted-foreground">{detail}</span>
      </span>
      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

function GraduationCapIcon() {
  return <BookOpen aria-hidden="true" className="size-4" />;
}

const resumeStrengths = [
  "Strong, easy-to-scan section structure",
  "Relevant coursework and project experience",
  "Consistent formatting across the page",
];
const resumeWeaknesses = [
  "Two project bullets could include clearer outcomes",
  "Summary does not yet name a target role",
  "Some skills need stronger context in experience",
];
const resumeSuggestions = [
  "Add a result or metric to your project descriptions",
  "Tailor the opening summary for each application",
  "Move your most relevant experience higher",
];

export function ResumeAnalyzerPage() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileMessage, setFileMessage] = useState("");

  return (
    <>
      <PageHeader
        title="Resume analyzer"
        description="Keep your experience clear, focused, and ready for the roles you want."
        actions={<Badge variant="outline" className="w-fit bg-card px-3 py-1 text-muted-foreground">Sample review · 82 / 100</Badge>}
      />
      <DemoNote>Example insights are shown below to preview the experience. Selecting a file does not run an analysis.</DemoNote>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(300px,0.68fr)]">
        <div className="space-y-6">
          <Panel>
            <SectionHeading title="Upload your resume" />
            <p className="mb-4 text-sm text-muted-foreground">Choose a PDF to stage it in this session.</p>
            <label
              className="flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-input bg-muted/35 px-5 py-7 text-center transition-colors hover:bg-muted/65"
              htmlFor="resume-pdf"
            >
              <span className="mb-3 flex size-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                <FileUp aria-hidden="true" className="size-6" />
              </span>
              <span className="font-semibold text-foreground">{fileName ?? "Choose a PDF resume"}</span>
              <span className="mt-1 text-sm text-muted-foreground">PDF files only · up to 10 MB</span>
              <Input
                id="resume-pdf"
                accept=".pdf,application/pdf"
                aria-describedby="resume-upload-message"
                className="sr-only"
                type="file"
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null;
                  if (file && file.type !== "application/pdf") {
                    setFileName(null);
                    setFileMessage("Please choose a PDF file.");
                    return;
                  }
                  setFileName(file?.name ?? null);
                  setFileMessage(file ? "File selected for this session. Resume analysis is not connected yet." : "");
                }}
              />
            </label>
            <p id="resume-upload-message" aria-live="polite" className="mt-3 text-sm text-muted-foreground">
              {fileMessage || "Your file stays in this browser session; no analysis is performed."}
            </p>
          </Panel>

          <Panel>
            <SectionHeading title="Review overview" action={<Badge variant="outline">Example insights</Badge>} />
            <p className="mb-5 text-sm leading-6 text-muted-foreground">A sample review for an early-career business analytics resume.</p>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <InsightGroup title="Strengths" icon={CheckCircle2} tone="text-chart-5" items={resumeStrengths} />
              <InsightGroup title="Areas to improve" icon={Activity} tone="text-chart-4" items={resumeWeaknesses} />
              <InsightGroup title="Suggestions" icon={Lightbulb} tone="text-chart-2" items={resumeSuggestions} />
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel>
            <SectionHeading title="Resume score" action={<Badge variant="outline">Sample</Badge>} />
            <div className="flex items-end gap-2">
              <span className="font-display text-5xl font-bold text-foreground">82</span>
              <span className="mb-1 text-sm text-muted-foreground">out of 100</span>
            </div>
            <Progress className="mt-4" value={82} />
            <p className="mt-4 text-sm leading-6 text-muted-foreground">A solid foundation with a few opportunities to make your impact more specific.</p>
          </Panel>
          <Panel>
            <SectionHeading title="Section breakdown" />
            <div className="space-y-5">
              <SkillBar name="Experience" value={88} />
              <SkillBar name="Skills & tools" value={84} />
              <SkillBar name="Summary" value={72} />
              <SkillBar name="Formatting" value={91} />
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}

function InsightGroup({
  title,
  icon: Icon,
  tone,
  items,
}: {
  title: string;
  icon: typeof CheckCircle2;
  tone: string;
  items: string[];
}) {
  return (
    <div className="rounded-md border border-border p-4">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Icon aria-hidden="true" className={`size-4 ${tone}`} /> {title}
      </h3>
      <ul className="mt-3 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-5 text-muted-foreground">
            <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-current" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

const sampleMatchSkills = ["SQL", "Excel", "Data visualization", "Communication"];
const sampleMissingSkills = ["A/B testing", "Product analytics", "Python"];

export function JobMatcherPage() {
  const [resume, setResume] = useState("alex-resume");
  const [description, setDescription] = useState(
    "Product Analyst Intern\n\nWe’re looking for a curious student with strong Excel, SQL, and communication skills. Experience with dashboards and customer research is a plus.",
  );
  const [notice, setNotice] = useState("");

  return (
    <>
      <PageHeader title="Job description matcher" description="Compare a role with your experience and identify what to emphasize." />
      <DemoNote>The match details are illustrative sample data. A real match calculation is not connected.</DemoNote>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.82fr)]">
        <div className="space-y-6">
          <Panel>
            <SectionHeading title="Set up a comparison" />
            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground" htmlFor="matcher-resume">Resume</label>
                <Select value={resume} onValueChange={setResume}>
                  <SelectTrigger id="matcher-resume"><SelectValue placeholder="Choose a resume" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="alex-resume">Alex Morgan · Business Analytics</SelectItem>
                    <SelectItem value="product-resume">Alex Morgan · Product Projects</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground" htmlFor="job-description">Job description</label>
                <Textarea
                  id="job-description"
                  className="min-h-48 leading-6"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Paste the role description here"
                />
                <p className="mt-2 text-xs text-muted-foreground">Sample role text · {description.length} characters</p>
              </div>
              <Button type="button" onClick={() => setNotice("Live matching is not connected. The results beside this form are sample content only.")}>
                <Target aria-hidden="true" />
                Review sample match
              </Button>
              {notice ? <p aria-live="polite" className="text-sm text-muted-foreground">{notice}</p> : null}
            </div>
          </Panel>
          <Panel>
            <SectionHeading title="Recommendations" />
            <ul className="space-y-4">
              <Recommendation icon={FileText} title="Lead with relevant projects" detail="Bring your dashboard project closer to the top of your resume." />
              <Recommendation icon={Target} title="Name your analytics tools" detail="Mention the tools you used in the project bullets, not only in a skills list." />
              <Recommendation icon={BookOpen} title="Build one focused skill" detail="A short A/B testing project could help address a listed requirement." />
            </ul>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel>
            <SectionHeading title="Match overview" action={<Badge variant="outline">Sample result</Badge>} />
            <div className="flex items-end gap-2">
              <span className="font-display text-5xl font-bold text-foreground">76%</span>
              <span className="mb-1 text-sm text-muted-foreground">illustrative match</span>
            </div>
            <Progress className="mt-4" value={76} />
            <p className="mt-4 text-sm leading-6 text-muted-foreground">Your sample profile aligns with several core skills in the role.</p>
          </Panel>
          <Panel>
            <SectionHeading title="Matching skills" action={<Badge variant="outline">4</Badge>} />
            <div className="flex flex-wrap gap-2">
              {sampleMatchSkills.map((skill) => <Badge key={skill} variant="outline" className="bg-accent/60 text-accent-foreground">{skill}</Badge>)}
            </div>
          </Panel>
          <Panel>
            <SectionHeading title="Skills to strengthen" action={<Badge variant="outline">3</Badge>} />
            <div className="flex flex-wrap gap-2">
              {sampleMissingSkills.map((skill) => <Badge key={skill} variant="outline" className="bg-muted/70 text-muted-foreground">{skill}</Badge>)}
            </div>
            <p className="mt-4 text-sm leading-5 text-muted-foreground">These are example gaps, not results from your selected resume.</p>
          </Panel>
        </div>
      </div>
    </>
  );
}

function Recommendation({ icon: Icon, title, detail }: { icon: typeof FileText; title: string; detail: string }) {
  return (
    <li className="flex gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground"><Icon aria-hidden="true" className="size-[18px]" /></span>
      <div><h3 className="text-sm font-semibold text-foreground">{title}</h3><p className="mt-1 text-sm leading-5 text-muted-foreground">{detail}</p></div>
    </li>
  );
}

const skillRows = [
  { name: "SQL", current: 78, target: 85, group: "Technical" },
  { name: "Data visualization", current: 68, target: 80, group: "Technical" },
  { name: "Communication", current: 86, target: 85, group: "Professional" },
  { name: "User research", current: 52, target: 70, group: "Product" },
];
const suggestedTopics = [
  { title: "A/B testing essentials", detail: "Understand hypotheses, sample sizes, and experiment readouts.", icon: Target },
  { title: "Python for analysis", detail: "Practice cleaning a small dataset and explaining your findings.", icon: Code2 },
  { title: "Presenting with data", detail: "Turn a chart into a concise recommendation for a team.", icon: MessagesSquare },
];

export function SkillGapPage() {
  return (
    <>
      <PageHeader title="Skill gap analysis" description="See how your current strengths compare with a product analytics internship goal." />
      <DemoNote>Skill levels are sample estimates for this portfolio preview, not a formal assessment.</DemoNote>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryTile label="Current skills" value="8" detail="In your profile" icon={BadgeCheck} />
        <SummaryTile label="Skills to develop" value="4" detail="For your target role" icon={Target} />
        <SummaryTile label="Suggested topics" value="3" detail="A practical starting point" icon={Lightbulb} />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
        <Panel>
          <SectionHeading title="Current vs. target skills" action={<Badge variant="outline">Product analyst intern</Badge>} />
          <div className="mb-4 grid grid-cols-[minmax(100px,1fr)_minmax(100px,1.1fr)_70px] gap-3 border-b border-border pb-3 text-xs font-semibold uppercase text-muted-foreground sm:grid-cols-[minmax(150px,1fr)_minmax(150px,1.4fr)_90px]">
            <span>Skill</span><span>Current level</span><span className="text-right">Target</span>
          </div>
          <div className="space-y-5">
            {skillRows.map((skill) => (
              <div key={skill.name} className="grid grid-cols-[minmax(100px,1fr)_minmax(100px,1.1fr)_70px] items-center gap-3 sm:grid-cols-[minmax(150px,1fr)_minmax(150px,1.4fr)_90px]">
                <div className="min-w-0"><p className="truncate text-sm font-medium text-foreground">{skill.name}</p><p className="mt-1 text-xs text-muted-foreground">{skill.group}</p></div>
                <div className="space-y-1.5"><Progress value={skill.current} /><span className="text-xs text-muted-foreground">{skill.current}%</span></div>
                <span className="text-right text-sm text-muted-foreground">{skill.target}%</span>
              </div>
            ))}
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel>
            <SectionHeading title="Your current strengths" />
            <div className="flex flex-wrap gap-2">
              {["SQL", "Excel", "Communication", "Storytelling", "Research", "Teamwork"].map((skill) => (
                <Badge key={skill} variant="outline" className="bg-accent/55 text-accent-foreground">{skill}</Badge>
              ))}
            </div>
          </Panel>
          <Panel>
            <SectionHeading title="Skills to build" />
            <ul className="space-y-3">
              {["A/B testing", "Python for analysis", "Product analytics", "Experiment design"].map((skill) => (
                <li key={skill} className="flex items-center gap-2 text-sm text-foreground"><Circle className="size-2.5 fill-chart-4 text-chart-4" />{skill}</li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>

      <section className="mt-8">
        <SectionHeading title="Suggested learning topics" />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {suggestedTopics.map((topic) => (
            <article key={topic.title} className="rounded-lg border border-border bg-card p-5">
              <span className="flex size-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground"><topic.icon aria-hidden="true" className="size-5" /></span>
              <h3 className="mt-4 text-sm font-semibold text-foreground">{topic.title}</h3>
              <p className="mt-2 text-sm leading-5 text-muted-foreground">{topic.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function SummaryTile({ label, value, detail, icon: Icon }: { label: string; value: string; detail: string; icon: typeof BadgeCheck }) {
  return (
    <article className="flex items-start justify-between gap-3 rounded-lg border border-border bg-card p-5">
      <div><p className="text-sm font-medium text-muted-foreground">{label}</p><p className="mt-2 font-display text-3xl font-bold text-foreground">{value}</p><p className="mt-2 text-xs text-muted-foreground">{detail}</p></div>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground"><Icon aria-hidden="true" className="size-5" /></span>
    </article>
  );
}

const interviewPrompts = {
  technical: {
    label: "Technical",
    icon: Code2,
    title: "SQL & data analysis",
    question: "A product team notices that weekly active users have dropped by 12%. What data would you look at first, and how would you investigate the change?",
    tip: "Start by clarifying the metric, checking for tracking changes, then segmenting the trend.",
  },
  hr: {
    label: "HR & behavioral",
    icon: Users,
    title: "Working with a team",
    question: "Tell me about a time you had to bring a group together around a shared goal. What did you do, and what did you learn?",
    tip: "Use a clear situation, your own actions, and a specific outcome.",
  },
};

export function InterviewPreparationPage() {
  const [mode, setMode] = useState<"technical" | "hr">("technical");
  const [topic, setTopic] = useState("product-analytics");
  const [practiceStarted, setPracticeStarted] = useState(false);
  const [answer, setAnswer] = useState("");
  const [saved, setSaved] = useState(false);
  const prompt = interviewPrompts[mode];
  const PromptIcon = prompt.icon;

  return (
    <>
      <PageHeader title="Interview preparation" description="Build confidence with a focused practice prompt and room to shape your answer." />
      <DemoNote>Question prompts below are examples. AI-generated practice and feedback are not connected.</DemoNote>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(300px,0.72fr)]">
        <div className="space-y-6">
          <Panel>
            <SectionHeading title="Choose a practice area" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(Object.keys(interviewPrompts) as Array<keyof typeof interviewPrompts>).map((key) => {
                const item = interviewPrompts[key];
                const Icon = item.icon;
                const selected = mode === key;
                return (
                  <Button
                    key={key}
                    type="button"
                    aria-pressed={selected}
                    className={`h-auto min-h-16 justify-start gap-3 px-4 py-3 text-left ${selected ? "" : "bg-card"}`}
                    variant={selected ? "default" : "outline"}
                    onClick={() => { setMode(key); setPracticeStarted(false); setSaved(false); }}
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
                    <span><span className="block text-sm font-semibold">{item.label}</span><span className={`mt-1 block text-xs font-normal ${selected ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{item.title}</span></span>
                  </Button>
                );
              })}
            </div>
            <div className="mt-5 max-w-lg">
              <label className="mb-2 block text-sm font-medium text-foreground" htmlFor="interview-topic">Topic</label>
              <Select value={topic} onValueChange={setTopic}>
                <SelectTrigger id="interview-topic"><SelectValue placeholder="Choose a topic" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="product-analytics">Product analytics</SelectItem>
                  <SelectItem value="sql">SQL & data</SelectItem>
                  <SelectItem value="communication">Communication</SelectItem>
                  <SelectItem value="teamwork">Teamwork</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Panel>

          <Panel>
            <SectionHeading title="Sample question" action={<Badge variant="outline">Not generated</Badge>} />
            <div className="flex gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground"><PromptIcon aria-hidden="true" className="size-5" /></span>
              <div>
                <p className="text-xs font-semibold uppercase text-muted-foreground">{prompt.title}</p>
                <p className="mt-2 text-base font-medium leading-7 text-foreground">{prompt.question}</p>
              </div>
            </div>
            <div className="mt-5 rounded-md bg-muted/65 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-foreground"><Lightbulb aria-hidden="true" className="size-4 text-chart-4" />A way to approach it</p>
              <p className="mt-2 text-sm leading-5 text-muted-foreground">{prompt.tip}</p>
            </div>
            <Button className="mt-5" type="button" variant={practiceStarted ? "secondary" : "default"} onClick={() => setPracticeStarted((current) => !current)}>
              {practiceStarted ? <Check aria-hidden="true" /> : <MessageCircleQuestion aria-hidden="true" />}
              {practiceStarted ? "Practice started" : "Start a practice session"}
            </Button>
          </Panel>

          <Panel>
            <SectionHeading title="Practice your answer" />
            <label className="mb-2 block text-sm font-medium text-foreground" htmlFor="practice-answer">Your notes</label>
            <Textarea
              id="practice-answer"
              className="min-h-40 leading-6"
              value={answer}
              onChange={(event) => { setAnswer(event.target.value); setSaved(false); }}
              placeholder="Draft the key points you want to cover…"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">{answer.length} characters · saved only in this session</p>
              <Button type="button" variant="outline" disabled={!answer.trim()} onClick={() => setSaved(true)}>{saved ? <Check aria-hidden="true" /> : null}{saved ? "Draft saved" : "Save draft"}</Button>
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel>
            <SectionHeading title="Preparation checklist" />
            <ul className="space-y-4">
              <ChecklistItem title="Review the role and company" detail="Connect your examples to the job description." done />
              <ChecklistItem title="Prepare a project story" detail="Explain your contribution and the outcome." />
              <ChecklistItem title="Practice a few questions aloud" detail="Keep your answers clear and concise." />
            </ul>
          </Panel>
          <Panel className="bg-muted/45">
            <span className="flex size-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground"><Clock3 aria-hidden="true" className="size-5" /></span>
            <h2 className="mt-4 font-display text-base font-semibold text-foreground">A little practice goes a long way</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Try one example, reflect on what felt strong, and come back to refine your story.</p>
          </Panel>
        </div>
      </div>
    </>
  );
}

function ChecklistItem({ title, detail, done = false }: { title: string; detail: string; done?: boolean }) {
  return (
    <li className="flex gap-3">
      <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${done ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}`}>
        {done ? <Check aria-hidden="true" className="size-3.5" /> : <Circle aria-hidden="true" className="size-3" />}
      </span>
      <span><span className="block text-sm font-semibold text-foreground">{title}</span><span className="mt-1 block text-sm leading-5 text-muted-foreground">{detail}</span></span>
    </li>
  );
}

const roadmapSteps = [
  { id: "foundation", title: "Strengthen your foundation", timing: "This month", detail: "Refresh SQL, spreadsheets, and core product metrics.", icon: BookOpen },
  { id: "project", title: "Build a portfolio project", timing: "Next 4–6 weeks", detail: "Analyze an open dataset and share a concise product recommendation.", icon: Code2 },
  { id: "practice", title: "Prepare for interviews", timing: "Along the way", detail: "Practice one technical and one behavioral story each week.", icon: MessagesSquare },
  { id: "apply", title: "Apply with focus", timing: "Ongoing", detail: "Target roles where your projects and skills connect to the team’s needs.", icon: BriefcaseBusiness },
];

export function CareerRoadmapPage() {
  const [goal, setGoal] = useState("product-analyst");
  const [completed, setCompleted] = useState<string[]>(["foundation"]);
  const progress = Math.round((completed.length / roadmapSteps.length) * 100);

  function toggleStep(id: string) {
    setCompleted((current) => current.includes(id) ? current.filter((step) => step !== id) : [...current, id]);
  }

  return (
    <>
      <PageHeader title="Career roadmap" description="Turn your product analytics goal into a practical sequence of next steps." />
      <DemoNote>This example roadmap is editable for the current session; your progress is not stored.</DemoNote>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(300px,0.72fr)]">
        <div className="space-y-6">
          <Panel>
            <SectionHeading title="Career goal" />
            <div className="max-w-xl">
              <label className="mb-2 block text-sm font-medium text-foreground" htmlFor="career-goal">Target role</label>
              <Select value={goal} onValueChange={setGoal}>
                <SelectTrigger id="career-goal"><SelectValue placeholder="Choose a goal" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="product-analyst">Product analyst</SelectItem>
                  <SelectItem value="business-analyst">Business analyst</SelectItem>
                  <SelectItem value="data-analyst">Data analyst</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Panel>

          <Panel>
            <SectionHeading title="Learning roadmap" action={<Badge variant="outline">4 milestones</Badge>} />
            <div className="space-y-3">
              {roadmapSteps.map((step, index) => {
                const Icon = step.icon;
                const isComplete = completed.includes(step.id);
                return (
                  <article key={step.id} className="flex gap-3 rounded-md border border-border p-4 sm:gap-4">
                    <div className="flex shrink-0 flex-col items-center">
                      <span className={`flex size-10 items-center justify-center rounded-md ${isComplete ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}`}>
                        {isComplete ? <Check aria-hidden="true" className="size-5" /> : <Icon aria-hidden="true" className="size-5" />}
                      </span>
                      {index < roadmapSteps.length - 1 ? <span className="mt-2 min-h-6 w-px flex-1 bg-border" /> : null}
                    </div>
                    <div className="min-w-0 flex-1 pb-1">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-muted-foreground">{step.timing}</p>
                          <h3 className="mt-1 text-sm font-semibold text-foreground">{step.title}</h3>
                        </div>
                        <Button size="sm" type="button" variant={isComplete ? "secondary" : "outline"} aria-label={`${isComplete ? "Mark incomplete" : "Mark complete"}: ${step.title}`} onClick={() => toggleStep(step.id)}>
                          {isComplete ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
                          {isComplete ? "Complete" : "Mark complete"}
                        </Button>
                      </div>
                      <p className="mt-2 text-sm leading-5 text-muted-foreground">{step.detail}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel>
            <SectionHeading title="Milestone progress" />
            <div className="flex items-baseline gap-2"><span className="font-display text-4xl font-bold text-foreground">{progress}%</span><span className="text-sm text-muted-foreground">complete</span></div>
            <Progress className="mt-4" value={progress} />
            <p className="mt-4 text-sm text-muted-foreground">{completed.length} of {roadmapSteps.length} steps marked complete</p>
          </Panel>
          <Panel>
            <SectionHeading title="Skills to focus on" />
            <div className="space-y-4">
              <SkillBar name="SQL & experimentation" value={76} />
              <SkillBar name="Data storytelling" value={61} />
              <SkillBar name="Product thinking" value={55} />
            </div>
          </Panel>
          <Panel>
            <SectionHeading title="Project ideas" />
            <ul className="space-y-4">
              <Recommendation icon={TrendingUp} title="Activation funnel review" detail="Map a sample onboarding journey and suggest one experiment." />
              <Recommendation icon={Building2} title="Local business insights" detail="Use public data to create a simple neighborhood trend report." />
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}

type ApplicationStatus = "Applied" | "In review" | "Interviewing" | "Offer";
type ApplicationRecord = {
  id: string;
  company: string;
  position: string;
  date: string;
  status: ApplicationStatus;
  note: string;
};

const initialApplications: ApplicationRecord[] = [
  { id: "1", company: "Linear", position: "Product Analyst Intern", date: "Jun 14, 2026", status: "Interviewing", note: "First round scheduled for next week" },
  { id: "2", company: "HubSpot", position: "Business Analyst Co-op", date: "Jun 12, 2026", status: "In review", note: "Follow up after two weeks" },
  { id: "3", company: "Wayfair", position: "Data Analyst Intern", date: "Jun 10, 2026", status: "Applied", note: "Referral from campus event" },
  { id: "4", company: "Toast", position: "Product Operations Intern", date: "Jun 08, 2026", status: "Offer", note: "Response requested by June 30" },
];

const statusClassNames: Record<ApplicationStatus, string> = {
  Applied: "border-primary/20 bg-primary/10 text-primary",
  "In review": "border-chart-4/25 bg-chart-4/15 text-foreground",
  Interviewing: "border-chart-2/20 bg-chart-2/10 text-chart-2",
  Offer: "border-chart-5/20 bg-chart-5/10 text-chart-5",
};

function isApplicationStatus(value: string): value is ApplicationStatus {
  return value === "Applied" || value === "In review" || value === "Interviewing" || value === "Offer";
}

export function ApplicationTrackerPage() {
  const [applications, setApplications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [newStatus, setNewStatus] = useState<ApplicationStatus>("Applied");
  const [notice, setNotice] = useState("");
  const filteredApplications = applications.filter((application) => {
    const matchesSearch = `${application.company} ${application.position} ${application.note}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (filter === "all" || application.status === filter);
  });

  function addApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const company = String(formData.get("company") ?? "").trim();
    const position = String(formData.get("position") ?? "").trim();
    const date = String(formData.get("date") ?? "");
    const note = String(formData.get("note") ?? "").trim();
    if (!company || !position || !date) return;

    setApplications((current) => [{
      id: `${Date.now()}-${company}`,
      company,
      position,
      date: new Date(`${date}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      status: newStatus,
      note,
    }, ...current]);
    setShowForm(false);
    setNotice(`${company} was added to this session’s application list.`);
    event.currentTarget.reset();
    setNewStatus("Applied");
  }

  return (
    <>
      <PageHeader
        title="Application tracker"
        description="Keep internship and job applications organized from first submission to offer."
        actions={
          <Button type="button" onClick={() => { setShowForm((current) => !current); setNotice(""); }}>
            {showForm ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
            {showForm ? "Close form" : "Add application"}
          </Button>
        }
      />
      <DemoNote>Applications in this preview are sample data. New entries stay in this browser session only.</DemoNote>

      {showForm ? (
        <Panel className="mb-6">
          <SectionHeading title="Add an application" />
          <form className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" onSubmit={addApplication}>
            <Field label="Company" name="company" placeholder="Company name" required />
            <Field label="Position" name="position" placeholder="Role or internship" required />
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground" htmlFor="application-date">Application date</label>
              <Input id="application-date" name="date" type="date" required />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground" htmlFor="application-status">Status</label>
              <Select value={newStatus} onValueChange={(value) => { if (isApplicationStatus(value)) setNewStatus(value); }}>
                <SelectTrigger id="application-status"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Applied">Applied</SelectItem>
                  <SelectItem value="In review">In review</SelectItem>
                  <SelectItem value="Interviewing">Interviewing</SelectItem>
                  <SelectItem value="Offer">Offer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="sm:col-span-2 xl:col-span-3">
              <label className="mb-2 block text-sm font-medium text-foreground" htmlFor="application-note">Notes</label>
              <Input id="application-note" name="note" placeholder="Referral, next step, or reminder" />
            </div>
            <div className="flex items-end">
              <Button className="w-full" type="submit"><Plus aria-hidden="true" />Add to tracker</Button>
            </div>
          </form>
        </Panel>
      ) : null}

      {notice ? <p aria-live="polite" className="mb-4 text-sm font-medium text-chart-5">{notice}</p> : null}

      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <SummaryTile label="Total applications" value={String(applications.length)} detail="In your session tracker" icon={BriefcaseBusiness} />
        <SummaryTile label="In progress" value={String(applications.filter((application) => application.status === "Applied" || application.status === "In review").length)} detail="Applied or under review" icon={Clock3} />
        <SummaryTile label="Interviews & offers" value={String(applications.filter((application) => application.status === "Interviewing" || application.status === "Offer").length)} detail="Next steps underway" icon={MessagesSquare} />
      </div>

      <Panel className="p-0">
        <div className="flex flex-col gap-4 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div><h2 className="font-display text-base font-semibold text-foreground">All applications</h2><p className="mt-1 text-sm text-muted-foreground">{filteredApplications.length} matching records</p></div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(210px,1fr)_180px]">
            <div className="relative">
              <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input aria-label="Search applications" className="pl-9" placeholder="Search company or role" value={search} onChange={(event) => setSearch(event.target.value)} />
            </div>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger aria-label="Filter by status"><SelectValue placeholder="All statuses" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="Applied">Applied</SelectItem>
                <SelectItem value="In review">In review</SelectItem>
                <SelectItem value="Interviewing">Interviewing</SelectItem>
                <SelectItem value="Offer">Offer</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead><tr className="border-b border-border text-xs font-semibold uppercase text-muted-foreground"><th className="px-5 py-3">Company & role</th><th className="px-4 py-3">Applied</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {filteredApplications.map((application) => (
                <tr key={application.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-4"><p className="font-medium text-foreground">{application.company}</p><p className="mt-1 text-sm text-muted-foreground">{application.position}</p></td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{application.date}</td>
                  <td className="px-4 py-4"><Badge variant="outline" className={statusClassNames[application.status]}>{application.status}</Badge></td>
                  <td className="max-w-64 truncate px-4 py-4 text-sm text-muted-foreground">{application.note || "—"}</td>
                </tr>
              ))}
              {filteredApplications.length === 0 ? (
                <tr><td className="px-5 py-12 text-center text-sm text-muted-foreground" colSpan={4}>No applications match that search. Try another company or status.</td></tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}

function Field({ label, name, placeholder, required = false }: { label: string; name: string; placeholder: string; required?: boolean }) {
  const id = `application-${name}`;
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-foreground" htmlFor={id}>{label}</label>
      <Input id={id} name={name} placeholder={placeholder} required={required} />
    </div>
  );
}