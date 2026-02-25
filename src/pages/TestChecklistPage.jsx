import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { TEST_ITEMS, getChecklistState, getPassedCount, isShipUnlocked, resetChecklistState, saveChecklistState } from "../lib/testChecklist";

function TestChecklistPage() {
  const [checklistState, setChecklistState] = useState(() => getChecklistState());
  const passedCount = useMemo(() => getPassedCount(checklistState), [checklistState]);
  const unlocked = useMemo(() => isShipUnlocked(checklistState), [checklistState]);

  useEffect(() => {
    saveChecklistState(checklistState);
  }, [checklistState]);

  function toggleItem(itemId) {
    setChecklistState((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  }

  function handleReset() {
    setChecklistState(resetChecklistState());
  }

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6 p-6 md:p-10">
      <Card>
        <CardHeader>
          <CardTitle>Built-in Test Checklist</CardTitle>
          <CardDescription>Validate readiness workflow before shipping.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border border-indigo-100 bg-indigo-50 px-4 py-3">
            <p className="text-sm font-semibold text-slate-900">Tests Passed: {passedCount} / 10</p>
            {passedCount < 10 ? <p className="mt-1 text-sm text-amber-700">Fix issues before shipping.</p> : null}
          </div>

          <div className="space-y-3">
            {TEST_ITEMS.map((item) => (
              <label key={item.id} className="block rounded-lg border border-indigo-100 bg-white px-4 py-3">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={Boolean(checklistState[item.id])}
                    onChange={() => toggleItem(item.id)}
                    className="mt-1 h-4 w-4 accent-[hsl(245_58%_51%)]"
                  />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{item.label}</p>
                    {item.hint ? <p className="mt-1 text-xs text-slate-500">How to test: {item.hint}</p> : null}
                  </div>
                </div>
              </label>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-indigo-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-indigo-50"
            >
              Reset checklist
            </button>
            <Link
              to="/prp/08-ship"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Open Ship Gate
            </Link>
            {!unlocked ? <p className="text-xs text-slate-500">Complete all 10 tests to unlock shipping.</p> : null}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

export default TestChecklistPage;
