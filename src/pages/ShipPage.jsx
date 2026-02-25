import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { getChecklistState, getPassedCount, isShipUnlocked } from "../lib/testChecklist";

function ShipPage() {
  const checklistState = getChecklistState();
  const passedCount = getPassedCount(checklistState);
  const unlocked = isShipUnlocked(checklistState);

  if (!unlocked) {
    return (
      <section className="mx-auto w-full max-w-4xl space-y-6 p-6 md:p-10">
        <Card>
          <CardHeader>
            <CardTitle>Shipping Locked</CardTitle>
            <CardDescription>Complete all required tests before release.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              Tests Passed: {passedCount} / 10. Fix issues before shipping.
            </div>
            <Link
              to="/prp/07-test"
              className="inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Go to Test Checklist
            </Link>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-4xl space-y-6 p-6 md:p-10">
      <Card>
        <CardHeader>
          <CardTitle>Shipping Unlocked</CardTitle>
          <CardDescription>All tests are passed. Release gate is open.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            Tests Passed: 10 / 10. Ready to ship.
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

export default ShipPage;
