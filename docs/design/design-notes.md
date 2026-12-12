# Design notes

Design file: [PO Approval UI mockups](https://claude.ai/artifact/8ymDaiSUnvKqA3kW1W94H1)

| File | Screen |
|---|---|
| 01-foundations.png | Colors, status colors, type, spacing, radius |
| 02-components.png | Shared components and their states |
| 03-po-list.png | PO list |
| 04-po-list-states.png | PO list: loading, empty, error |
| 05-po-detail.png | PO detail |
| 06-po-detail-states.png | PO detail: success, saving, 403, 409, 400, 404 |

## List screen
- Data matches the API seed data (SeedData.cs). The mocks use the same 7 POs.
- Show dates in the user's local time and amounts with 2 decimals.
- Click a PO number to open its detail page.

## Detail screen
- The UI never checks approval rules. Every user sees Approve and Reject, and the API decides.
- 400 shows under the comment box. 403 and 409 show as an alert above the buttons. 404 replaces the page.
- While saving, the buttons and the comment box are disabled.
- On success, show the PO the API returns and clear the comment.

## Error messages
The UI picks the heading by status code. The text is the API's ProblemDetails `detail`, shown as is.

| Status | Heading | Where |
|---|---|---|
| 400 | (none) | Under the comment box |
| 401 | Unknown user | Alert |
| 403 | Not allowed | Alert above the buttons |
| 404 | Purchase order not found | Replaces the page |
| 409 | Wrong status | Alert above the buttons |

Success messages: "Purchase order approved" or "Purchase order rejected", with "The status is now {status}."