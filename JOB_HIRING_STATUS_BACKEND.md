# Job Hiring Status Backend Contract

The frontend now separates two job concepts:

- `status`: moderation status, such as `pending`, `approved`, `rejected`.
- `hiringStatus`: employer/admin hiring state, either `not_hired_yet` or `hired`.

Approved jobs with `hiringStatus: "not_hired_yet"` display:

- Active: active
- Not Hired Yet: active
- Hired: inactive

Approved jobs with `hiringStatus: "hired"` display:

- Active: inactive
- Not Hired Yet: inactive
- Hired: active

## Required Model Field

Add this to the job model:

```js
hiringStatus: {
  type: String,
  enum: ["not_hired_yet", "hired"],
  default: "not_hired_yet",
}
```

## Required Admin Route

The frontend calls:

```http
PATCH /api/admin/jobs/:id/hiring-status
Content-Type: application/json

{
  "hiringStatus": "hired"
}
```

or:

```json
{
  "hiringStatus": "not_hired_yet"
}
```

The route should require admin auth, update the job, and return:

```json
{
  "success": true,
  "job": {
    "_id": "...",
    "hiringStatus": "hired"
  }
}
```

Public job search results should include `hiringStatus` so job cards can display the correct labels.
