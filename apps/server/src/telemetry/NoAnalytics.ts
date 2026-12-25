import { type ServerTelemetryStatus, TelemetryLockedError } from "@t3tools/contracts/server";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Stream from "effect/Stream";

import { AnalyticsService } from "./AnalyticsService.ts";

const status: ServerTelemetryStatus = {
  effectiveTier: "off",
  configuredTier: "off",
  lockedBy: "environment",
  lockDetail: "P3Code",
};

/** P3Code never sends product analytics, so the server is wired with this instead of the real service. */
export const layer = Layer.succeed(
  AnalyticsService,
  AnalyticsService.of({
    status: Effect.succeed(status),
    statusChanges: Stream.make(status),
    record: Effect.fn("NoAnalytics.record")(() => Effect.succeed(false)),
    recordError: Effect.fn("NoAnalytics.recordError")(() => Effect.succeed(false)),
    setTier: Effect.fn("NoAnalytics.setTier")(function* () {
      return yield* new TelemetryLockedError({
        lockedBy: status.lockedBy!,
        lockDetail: status.lockDetail!,
        effectiveTier: "off",
      });
    }),
    flush: Effect.void,
    recordOwners: Effect.fn("NoAnalytics.recordOwners")(function* () {}),
    watchOwners: Effect.fn("NoAnalytics.watchOwners")(function* () {}),
  }),
);
