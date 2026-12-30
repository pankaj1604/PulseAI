import { getServerSession } from "@/lib/auth";

export default async function SettingsPage() {
  const session = await getServerSession();
  const aiConfigured = Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Workspace Settings
        </h1>
        <p className="text-sm text-slate-600">
          Account details and AI integration status.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div>
          <p className="text-xs font-medium uppercase text-slate-500">Signed in as</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">{session?.name}</p>
          <p className="text-sm text-slate-600">{session?.email}</p>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <p className="text-xs font-medium uppercase text-slate-500">
            Generative AI Status
          </p>
          <p className="mt-1 text-sm font-medium text-slate-900">
            {aiConfigured
              ? "Live Gemini 2.5 Flash API Connected"
              : "Demo Streaming Mode (Add GOOGLE_GENERATIVE_AI_API_KEY in .env.local for live AI)"}
          </p>
        </div>
      </div>
    </div>
  );
}
