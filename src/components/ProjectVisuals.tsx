import React from 'react';

interface ProjectVisualProps {
  projectId: string;
  projectName?: string;
  gradient: string;
  screenshot?: string;
}

/**
 * Layered 3D UI preview mini-scenes for each portfolio project.
 * Renders a real project screenshot when provided, otherwise shows a 3D layered UI mockup.
 */
export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  projectId,
  projectName,
  gradient,
  screenshot,
}) => {
  if (screenshot) {
    const heightClass = projectId === 'schoolflow' ? 'h-56 sm:h-64' : 'h-48 sm:h-52';
    return (
      <div
        className={`relative ${heightClass} rounded-2xl bg-gradient-to-br ${gradient} border border-stone-200/80 p-2.5 sm:p-3 flex flex-col overflow-hidden shadow-xs group`}
      >
        <div className="depth-layer-2 flex-1 rounded-xl border border-stone-200/90 bg-white shadow-md overflow-hidden flex flex-col">
          <div className="h-5 px-2.5 bg-stone-50/95 border-b border-stone-200/80 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400/80" />
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="text-[9px] font-mono text-stone-400 truncate max-w-[140px]">
              {projectName ?? projectId}
            </span>
          </div>
          <div className="relative flex-1 overflow-hidden bg-stone-100">
            <img
              src={screenshot}
              alt={`${projectName ?? projectId} preview`}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    );
  }
  if (projectId === 'schoolflow') {
    return (
      <div
        className={`relative h-56 sm:h-64 rounded-2xl bg-gradient-to-br ${gradient} border border-indigo-100 p-5 flex flex-col justify-between overflow-hidden`}
      >
        <div className="depth-layer-1 flex items-center justify-between text-[11px] font-medium text-stone-500">
          <span className="px-2.5 py-1 rounded-full bg-white/90 border border-indigo-100 text-indigo-700 font-semibold shadow-xs">
            ✦ SchoolFlow OS
          </span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
            Unified Portal
          </span>
        </div>

        <div className="depth-layer-3 float-slow mx-auto w-full max-w-[260px] rounded-2xl bg-white/95 border border-indigo-100 shadow-lg p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-900">Academic Overview</span>
            <span className="text-[10px] font-mono text-indigo-600">RBAC Active</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="rounded-lg bg-indigo-50/80 py-1.5 px-1">
              <div className="text-xs font-bold text-indigo-700">Admin</div>
              <div className="text-[10px] text-stone-500">Control</div>
            </div>
            <div className="rounded-lg bg-sky-50/80 py-1.5 px-1">
              <div className="text-xs font-bold text-sky-700">Faculty</div>
              <div className="text-[10px] text-stone-500">Classes</div>
            </div>
            <div className="rounded-lg bg-violet-50/80 py-1.5 px-1">
              <div className="text-xs font-bold text-violet-700">Parent</div>
              <div className="text-[10px] text-stone-500">Updates</div>
            </div>
          </div>
        </div>

        <div className="depth-layer-2 flex items-center justify-center gap-2 text-[11px] text-stone-500">
          <span className="px-2 py-0.5 rounded-md bg-white/80 border border-stone-200/70">
            Attendance
          </span>
          <span className="px-2 py-0.5 rounded-md bg-white/80 border border-stone-200/70">
            Records
          </span>
          <span className="px-2 py-0.5 rounded-md bg-white/80 border border-stone-200/70">
            Notices
          </span>
        </div>
      </div>
    );
  }

  if (projectId === 'expyro') {
    return (
      <div
        className={`h-32 rounded-2xl bg-gradient-to-br ${gradient} border border-stone-200/70 p-4 flex items-center justify-center`}
      >
        <div className="depth-layer-2 float-slow w-full max-w-[230px] rounded-xl bg-white/95 border border-stone-200/80 shadow-md p-2.5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-stone-800">Pantry Tracker</span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium">
              Fresh
            </span>
          </div>
          <div className="flex items-center justify-between text-[10px] text-stone-500">
            <span>Organic Milk · 2d left</span>
            <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 font-medium">
              Alert
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'clinicq') {
    return (
      <div
        className={`h-32 rounded-2xl bg-gradient-to-br ${gradient} border border-stone-200/70 p-4 flex items-center justify-center`}
      >
        <div
          className="depth-layer-2 float-slow w-full max-w-[230px] rounded-xl bg-white/95 border border-stone-200/80 shadow-md p-2.5 flex items-center justify-between"
          style={{ animationDelay: '-1.2s' }}
        >
          <div>
            <div className="text-[10px] font-mono text-indigo-600 uppercase">Now Serving</div>
            <div className="text-sm font-bold text-stone-900">Token #A-14</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-stone-500">Queue</div>
            <div className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-semibold">
              4 Waiting
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'novacart') {
    return (
      <div
        className={`h-32 rounded-2xl bg-gradient-to-br ${gradient} border border-stone-200/70 p-4 flex items-center justify-center`}
      >
        <div
          className="depth-layer-2 float-slow w-full max-w-[230px] rounded-xl bg-white/95 border border-stone-200/80 shadow-md p-2.5 flex items-center justify-between"
          style={{ animationDelay: '-2.1s' }}
        >
          <div className="space-y-0.5">
            <div className="text-xs font-semibold text-stone-900">NovaCart Store</div>
            <div className="text-[10px] text-stone-500">3 Items in Bag</div>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-semibold">
            Checkout →
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`h-32 rounded-2xl bg-gradient-to-br ${gradient} border border-stone-200/70 p-4 flex items-center justify-center`}
    >
      <div
        className="depth-layer-2 float-slow w-full max-w-[230px] rounded-xl bg-white/95 border border-stone-200/80 shadow-md p-2.5 space-y-1.5"
        style={{ animationDelay: '-3s' }}
      >
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-stone-800">Monthly Budget</span>
          <span className="font-mono text-indigo-600 font-semibold">68% used</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-stone-100 overflow-hidden">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-indigo-600 to-violet-500" />
        </div>
      </div>
    </div>
  );
};
