import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";

import { AnalyticsService } from "./AnalyticsService.ts";

/** P3Code never sends product analytics, so the server is wired with this instead of the real service. */
export const layer = Layer.succeed(
  AnalyticsService,
  AnalyticsService.of({
    record: Effect.fn("NoAnalytics.record")(function* () {
      return false;
    }),
    flush: Effect.void,
    recordOwners: Effect.fn("NoAnalytics.recordOwners")(function* () {}),
  }),
);
