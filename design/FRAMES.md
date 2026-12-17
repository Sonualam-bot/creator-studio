# Figma Frame Index

Source: the assignment Figma file (shared privately, view-only).
Fetched once through the Framelink MCP (`get_figma_data`) on 2026-12-16.

> **Figma API budget:** Viewer seats get a very small REST API quota. After 5 calls the
> token was rate-limited (HTTP 429, retry after ~111 h). **Do not call Figma for a frame list again. Use this file.**
> Visual detail per screen comes from PNG exports in `design/screens/<node-id>.png`
> (see "Screenshots" below).

Every frame is 1440 px wide (desktop-first). App font: **Geist** (confirmed in Figma). Labels use SemiBold 600.

> **No 3d frame exists.** The numbering jumps from 3c to 3e (ACC-002/003 are also absent). The designer's
> arrows go 3c → 3f directly, so the build follows that. This is a gap in the design, not a skipped screen.

---

## Section 1: Creator Registration & Login (`1:1526`)

### Flow

```
Landing ──Sign In──▶ 3a Sign in / Sign up (email) ◀──Mobile toggle──▶ 3a (phone)
                         │                                              │
           existing acct │ new acct                                     ▼
                         ▼        ▼                               3e OTP verification
              3b Email + password   3c Email + create password          │
                 │        │                    │                        │
     Forgot pwd  │        └──────────┬─────────┘────────────────────────┘
                 ▼                   ▼
      recovery-2 Check inbox   3f Profile completion (PRO-001)
                 │                   │ avatar upload
   Resend link   ▼                   ▼
      recovery-1 Reset request  Crop photo ──Save──▶ PRO-002 ──▶ 3g Your website
```

### Frames

| # | Screen | State | Node ID |
|---|--------|-------|---------|
| L | Landing Page (lo-fi dummy) | entry | `1:1604` |
| 3a | Sign In or Sign Up (Email), ACC-001 | default | `1:1527` |
| 3a | | filled (active) | `1:1770` |
| 3a | | error: invalid email | `1:2686` |
| 3a | Sign In or Sign Up via Phone, ACC-001a | default | `1:1647` |
| 3a | | filled (active) | `1:1793` |
| 3b | Continue with Email (Existing Account) | default | `1:1550` |
| 3b | | filled (active) | `1:1809` |
| 3b | | error: incorrect password | `1:2606` |
| 3b-r1 | Reset Password (Request), ACC-006 | default | `1:2561` |
| 3b-r2 | Check Your Inbox, ACC-006 | default | `1:2573` |
| 3c | Continue with Email (New Account) | default | `1:1567` |
| 3c | | filled (active) | `1:1826` |
| 3c | | error: weak password | `1:2586` |
| 3e | OTP Verification, ACC-004 | default | `1:1628` |
| 3e | | filled (active) | `1:1863` |
| 3e | | error: incorrect code | `1:2626` |
| 3f | Profile Completion, PRO-001 | default | `1:1583` |
| 3f | | filled (active) | `1:1842` |
| 3f | | error: username taken | `1:2654` |
| 3f | | crop photo (after upload) | `1:2506` |
| 3f | | crop photo (upload failed) | `1:1728` |
| 3f | | upload error: file too large | `1:1704` |
| 3f | | error: photo required (Continue without photo) | `1:1680` |
| 3f | Profile Completion, PRO-002 | after crop saved | `1:1888` |
| 3g | Your Website (Preview + Customize) | default (Figma name ends in "New") | `1:1909` |

---

## Section 2: Bookings (`3:3833`)

### Flow

```
C0 First-time intro ──Get started──▶ C5 Availability & pricing (Availability tab)
                                         │
       ┌─────────────────┬───────────────┼────────────────────┬──────────────────┐
       ▼                 ▼               ▼                    ▼                  ▼
  C25 + Add hours   C26 Copy hours   C27 Unavailable     C41 Unsaved changes  C42 Switch tab
   (inline edit)     (popover)        days (modal)        (modal on leave)     w/ unsaved (modal)
                         │
                         ▼
                    C26b Copy again (days already match)
                                         │ Save availability
                                         ▼
                              C40 Saving… ──▶ C40b Changes saved (toast)

Calls:
C1 Calls landing (fans) ──View details──▶ C23 Fan request (side panel) ──Decline──▶ C36 Decline modal ──▶ C32 After decline (refunded)
Upcoming call: C49 More menu (⋯) · C48 Join window open (T-10 min) · C50 Call started (Join now)
Global notifications (any page): C51 Upcoming call (T-10 min) · C51b Call started
```

### Frames

| # | Screen | Node ID |
|---|--------|---------|
| C0 (alt) | Bookings: first-time intro (hero + Get started) | `3:6382` |
| C5 | Availability & pricing, Availability tab | `3:6514` |
| C25 | Availability: + Add hours (inline edit) | `3:6140` |
| C26 | Availability: Copy hours (popover) | `3:5893` |
| C26b | Availability: Copy again (days already match) | `3:6744` |
| C27 | Availability: Add unavailable days (modal) | `3:7970` |
| C40 | Availability: Save, Saving… | `3:7002` |
| C40b | Availability: Save, Changes saved (toast) | `3:7215` |
| C41 | Availability: Unsaved changes (modal) | `3:7424` |
| C42 | Availability: Switching tab with unsaved changes (modal) | `3:7660` |
| C1 | Calls: Landing (fans) | `3:3860` |
| C23 | Calls: View details, fan request (side panel) | `3:4092` |
| C36 | Calls: Decline, fan (modal) | `3:4641` |
| C32 | Calls: After decline (fan refunded) | `3:4414` |
| C49 | Calls: Upcoming call, More menu (⋯) | `3:4941` |
| C48 | Calls: Join window open (10 min before) | `3:5189` |
| C50 | Calls: Call has started (Join now) | `3:5424` |
| C51 | Any page: Upcoming call notification (10 min before) | `3:5659` |
| C51b | Any page: Call started notification | `3:5774` |

Designer notes read from the canvas so far:
- "State 1: User adding time slot from the dropdown" (C25)
- "After deciding the availability, when user clicks on Save availability" (C5 → C40)
- Section header: "Booking page modals"

---

## Screenshots (replacement for API calls)

> **Not committed.** The exports come from a privately shared design, so `design/screens/` is
> git-ignored and lives only on the developer's machine. To work on a screen after cloning, export
> its frame from Figma into this folder using the naming below.

For each frame: select it in Figma, then **Export → PNG 1x** in the right panel.
Save it as `design/screens/<node-id with ":" replaced by "-">.png`, for example `design/screens/1-1527.png`.
To export many at once: shift-select several frames and export them in one go, then rename.

Read exact hex colors and font sizes from Figma's right-hand properties panel (viewers can see it)
and record them in `src/styles/tokens/` instead of guessing from pixels.
