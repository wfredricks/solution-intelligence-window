// Why: This is the v0.1.0-pre scaffold for @solution-intelligence/window.
//      Product code will be added in build Stage 6 — the SI/W Window:
//      consumer-facing, role-scoped views over a Solution Intelligence
//      Graph. Until then, this module exports only its version so the
//      toolchain can be verified end to end.

/**
 * Package version.
 *
 * Why: Provides a single import-able symbol so Stage 1b's smoke test
 * has something real to assert against. Will be joined by the
 * role-scoped view exports and deliverable renderers in Stage 6.
 *
 * @requirement REQ-SI-NF-052 (JSDoc on exported symbols)
 */
export const VERSION = '0.1.0-pre';
