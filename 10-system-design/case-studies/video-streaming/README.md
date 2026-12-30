# Case study: Video streaming

[Previous](../notification-service/README.md) · [Case studies](../README.md) · [Next](../social-media/README.md)

## Problem

Let creators upload videos and viewers watch them smoothly on any connection.

## Functional requirements

- Upload, process and publish a video.
- Adaptive playback.
- Out of scope: live streaming, recommendations.

## Non-functional requirements

- Playback starts within about 2 seconds.
- Uploaded originals are durable.
- Processing may take minutes.

## Capacity estimate

Assume 1 million daily viewers watching 1 hour at 3 Mbps, 10% watching at once, and 1,000 hours uploaded a day with renditions totalling 8 Mbps.

| Measure | Value |
|---|---|
| Delivery per day | about 1.35 PB |
| Peak bandwidth | about 300 Gbps |
| New encoded storage | about 3.6 TB a day, 1.3 PB a year, plus originals |

Bandwidth, not request handling, drives the design.

## High-level design

Clients upload straight to object storage. Workers split the video into chunks and encode each at several qualities. A CDN serves HLS segments; the API handles only metadata and permission.

## Database schema

```sql
CREATE TABLE videos (id uuid PRIMARY KEY, owner_id bigint NOT NULL, title text NOT NULL, status text NOT NULL, source_key text NOT NULL);
CREATE TABLE renditions (video_id uuid REFERENCES videos, name text, bandwidth int, width int, height int, PRIMARY KEY (video_id, name));
CREATE TABLE chunks (video_id uuid, rendition text, idx int, status text NOT NULL, PRIMARY KEY (video_id, rendition, idx));
```

## API contracts

| Request | Response |
|---|---|
| `POST /videos` | `201 { id, uploadUrl }` |
| `POST /videos/:id/complete` | `202` |
| `GET /videos/:id` | status |
| `GET /videos/:id/playback` | signed playlist URL |

## Architecture and flow

```mermaid
flowchart LR
  U[uploader] --> S[(originals)] --> Q[queue] --> W[encoder workers] --> H[(segments)]
  H --> C[CDN] --> V[viewer]
  A[API] --> DB[(metadata)]
  V --> A
```

## Scaling

Encode chunks in parallel and add workers by queue depth. Cache segments at the edge, protect storage with an origin shield, and move rarely watched videos to cheaper storage.

## Failure scenarios

| Failure | Response |
|---|---|
| Upload interrupted | resume a multipart upload |
| Worker dies | the chunk job is retried |
| Corrupt file | mark failed after limited attempts |
| CDN region problem | route to another edge or CDN |

## Security

Limit upload size and type, treat media files as hostile input and encode in isolated workers, and use short-lived signed URLs. Signing controls access; it does not stop copying.

## TypeScript implementation

- [video.ts](../demo/src/video.ts) and [tests](../demo/test/video.test.ts)

HLS master playlist, repeat-safe progress tracking and signed paths. Encoding itself would use a tool such as FFmpeg.
