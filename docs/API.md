# API contract

The API is versioned under `/api/v1`.

Before implementation, agree and document each endpoint's:
- method and path
- authentication and required role
- request schema
- success response
- error codes
- pagination behaviour (if applicable)

Use JSON over HTTPS. Use ISO 8601 timestamps and camelCase JSON property names.

Proposed consistent error shape:

```json
{
  "error": {
    "code": "INVITE_NOT_FOUND",
    "message": "Invitation was not found"
  }
}
```

This is the initial contract convention; endpoint-specific schemas will be added in the next engineering step.
