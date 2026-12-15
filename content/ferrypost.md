# Ferrypost: case study

**Role:** Design and development (solo)
**Type:** Webhook delivery service with a load-tested queue
**Stack:** Go 1.27, Postgres 17 (pgx), Prometheus, Standard Webhooks signatures, Docker, GitHub Actions, Render
**Links:** [Live](https://ferrypost.onrender.com) · [Console](https://ferrypost.onrender.com/console) · [API reference](https://ferrypost.onrender.com/docs) · [Code](https://github.com/shervs336/ferrypost)

![Ferrypost](thumbnail@2x.png)

---

## Short version (for a portfolio card)

> A webhook delivery service in Go with Postgres as the only infrastructure. It signs every event, retries with backoff and jitter, holds failing endpoints behind a circuit breaker, and keeps undeliverable events in a replayable dead-letter queue.
>
> Results: 613 deliveries a second on 2 CPUs with a 5 ms median first attempt, 77 a second on a tenth of a CPU, and none lost or duplicated across 44,000 load-tested events.

---

## Problem

Every product that sends webhooks rebuilds the same machinery: retries that don't hammer a struggling receiver, signatures receivers can check, a way to see what failed and send it again. The first version is usually a `for` loop with `time.Sleep`. It loses events on deploy, retries a dead endpoint forever, and can't answer "did the customer get it?". I wanted a service that makes those guarantees explicit and proves them under load.

## Approach

- **The queue is a Postgres table.**
  - Workers claim due deliveries with `FOR UPDATE SKIP LOCKED` and hold a 45-second lease.
  - `LISTEN/NOTIFY` wakes them the moment an event lands, so there's no polling delay.
  - A crashed worker's leases expire and its deliveries return to the queue. If it comes back and reports late, the attempt number fences the stale result off.
- **Retries that respect the receiver.**
  - 12 attempts over about a day: 5 s, 15 s, 45 s, and so on, capped at 6 hours, with equal jitter.
  - `Retry-After` is honoured on 429 and 503.
  - `410 Gone` disables the endpoint and dead-letters what was waiting.
- **A circuit breaker per endpoint, stored in its row.** Every worker sees the same state. Five failures in a row open it; deliveries waiting behind it don't spend their retries; one probe at a time tests whether the endpoint is back.
- **Standard Webhooks signatures**, so receivers verify with an existing library in any language. Rotating a secret signs with both for 24 hours.
- **SSRF protection in the dialer.** Private, loopback, link-local and cloud metadata addresses are refused after DNS resolution, which also defeats DNS rebinding. No redirects, no environment proxies.
- **A console with test inboxes** that can be told to be flaky, down, rate limited, slow or gone, so every path can be watched without writing a receiver.

![Console](screenshots/desktop/02-console.png)

## Key decisions

| Decision | Why |
|---|---|
| Postgres as the queue, no broker | Delivery state, the attempt log and the breaker live in one transaction with the event. Nothing else to run, back up or pay for, and `SKIP LOCKED` scales to hundreds of deliveries a second, which the load test confirmed. |
| Breaker state in the endpoint row | An in-memory breaker per worker opens late and disagrees with itself. One row means one answer, and it survives restarts. |
| At-least-once, with a stable `webhook-id` | Exactly-once delivery over HTTP isn't possible. Saying so, and giving receivers a stable id to deduplicate on, is honest and simple. |
| Async commit for worker writes only | Ingest keeps synchronous commits: an accepted event must survive a crash. A lost *outcome* only means a resend, which at-least-once already allows. |
| One binary, three modes | `serve` runs API and workers together for a single free instance; `api` and `worker` split them when scaling. |
| Render's free web service | Docker deploys with no card. It sleeps after 15 minutes idle; retries waiting in Postgres pause and resume when it wakes, so the demo loses nothing by sleeping. |

## The load test at work

`scripts/loadtest.sh` runs Postgres, Ferrypost and a generator in Docker. The generator's receiver verifies every signature, fails a chosen share of first attempts, and at the end checks that every event reached every endpoint exactly once.

The first version managed **97 deliveries a second**, with first attempts waiting a median 17 seconds. Three measured changes:

1. **Successes stopped taking the endpoint's row lock.** Every result locked the endpoint row to update the breaker, so one endpoint's deliveries ran single file. A success on a healthy endpoint now runs a conditional update that matches nothing and locks nothing.
2. **Worker writes moved to asynchronous commit**, so the locks that remain aren't held through an fsync.
3. **Fewer round trips.** A success is one statement (fenced update, attempt log and breaker reset in CTEs). A failure is two pipelined round trips instead of six.

| | Deliveries/s (2 CPU) | First attempt p50 |
|---|---|---|
| Before | 97 | 17 s |
| After | **613** | **5 ms** |

The test also caught a bug in itself: throughput was measured to the *last* delivery, so one event that correctly waited minutes for its fifth try made everything look three times slower. It now reports sustained first-attempt throughput and the retry tail separately.

## Challenges

- **A flaky circuit-breaker test.** One delivery in a hundred runs went to the dead-letter queue early. While the breaker was open, deferred deliveries were pushed back past their due time, so the same delivery kept being chosen as the probe and burned its retries. Restoring the original due time on defer rotates the probe; the test then passed 58 runs in a row.
- **Toolchain blocked on my machine.** Windows Application Control stops Go's compiler from running, so every build, test and the race detector run in a Docker container. CI does the same on Linux.
- **Proving "exactly one claim".** An integration test runs four workers against 400 deliveries with the race detector on, then checks each was attempted once. Another kills a worker mid-delivery and checks its late result is ignored.

## Testing

- Unit tests for signing (against the Standard Webhooks reference vector), retry timing, the breaker, SSRF filtering and rate limiting.
- 12 integration tests against real Postgres under `-race`: signed delivery with retries, fan-out, idempotency, dead letters and replay, `Retry-After`, `410`, the circuit breaker, four concurrent workers, lease recovery and fencing, private-address blocking, auth and limits, and the test inboxes.
- `go vet` and `staticcheck` clean. CI runs all of it with a Postgres service, then builds the Docker image.

## Result

- **613 deliveries a second** on 2 CPUs (5 ms / 18 ms first-attempt p50 / p99), and **77 a second on 0.1 CPU**, the shape of the free instance: about 3.3 million events a day.
- **0 lost and 0 duplicated** across 44,000 events in four runs, including runs where 10% of first attempts failed.
- 11–14 MB of memory in every run.

| Landing page | Phone | Dark |
|---|---|---|
| ![Landing](screenshots/desktop/01-home.png) | ![Phone](screenshots/mobile/01-home.png) | ![Dark](screenshots/desktop/05-dark.png) |

## What I'd do next

- Per-endpoint ordering for receivers that need events in sequence, at a throughput cost.
- A transactional outbox client library, so apps publish in the same transaction as their own write.
- Run the load test against managed Postgres to measure without Docker Desktop's slow fsync.
