# LeafNote | Product requirements document

**Draft 0.1 · Android phones · Open-source project**

## Product goal

A grower with a collection of houseplants needs to remember what changed, what care each plant received, and what to check next. Today a close-up of a brown leaf tip may be buried in a phone gallery with no link to the last watering or repotting. LeafNote brings that evidence together in one offline journal per plant.

**Primary user** — A person caring for several plants, including multiple specimens of the same species. They often record care one-handed while moving between pots and review photos later on a larger screen. The user decides when and how to care for each plant.

**Release outcome** — With the device offline, the grower can create a plant, capture a change, set a follow-up, record care, and later reconstruct the sequence from the journal, gallery, and calendar. All three views agree after an edit or restart.

## Scope and agent instructions

The last reported build was a Hello World prototype. Inspect the current repository before planning changes. This document describes target behavior. It does not establish which features have shipped.

- Implement only the milestone or requirement IDs assigned in the current task. If asked to plan, return a plan and wait for an implementation request.
- Keep the existing Expo, React Native, and TypeScript project. Follow repository conventions. SQLite, app-managed photos, and local notifications are proposed implementation choices. Keep technical design decisions separate from product requirements.
- Use the acceptance checks below to verify the assigned behavior. Report changed files, checks run, outcomes, and anything still unverified. Identify checks that require a device.
- Keep all roadmap items out of MVP implementation unless explicitly promoted. Do not add accounts, a backend, AI diagnosis, automatic care prescriptions, ads, subscriptions, or hardware dependencies to the MVP.
- Screen names and example data are illustrative. Do not hardcode the sample collection, dates, or plant names into production.

## Suggested delivery sequence

Each milestone should leave a working app. The order is a proposal for dividing work into reviewable changes. Later milestones extend earlier ones.

| ID | Deliverable | Exit check |
| --- | --- | --- |
| M1 | Create and open a plant, log a watering, and show the updated history on a phone. Save locally from day one. | AC-01, AC-02, AC-03 |
| M2 | Complete collection management, event categories, editing, the sick mark, filters, and calendar. | AC-04 through AC-07, AC-18 |
| M3 | Capture, import, manage, and review photos. | AC-08 through AC-10 |
| M4 | Schedule local reminders, resolve tasks, and reconcile recorded care. | AC-11 through AC-16 |
| M5 | Verify the full journey offline and on different screen sizes. | AC-17 and all previous checks |

## MVP requirements

**Reading guide** — Each FR section defines required user behavior for the MVP. The examples illustrate the intent. The acceptance checks are minimum test cases, not an exhaustive test suite.

### A brown spot, from first photo to follow-up

| When | What you do | What LeafNote records |
| --- | --- | --- |
| Monday evening | Open Palo de Brasil, photograph the whole plant and the brown tip, then write “Only the newest leaf.” | One dated observation with two photos. No diagnosis required. |
| Monday evening | Set “Check soil tomorrow at 10 AM” and a separate reminder to photograph the tip next Monday. | Two independent tasks linked to the plant. |
| Tuesday at 10 AM | Check the soil, record “Still damp,” and schedule another check for Thursday. | A completed soil check, a note, and a new reminder. The last watering date stays unchanged. |
| Thursday | Water the plant and log it directly from its profile. | One watering appears in the journal and calendar. The profile shows Thursday as the last watering. |
| Next Monday | Take another close-up, open the earlier photo in the gallery, and add “Spot looks unchanged.” | A second observation preserves the original evidence. A dedicated comparison view can come later. |

### FR-01 · Find a plant or add one

Open **Plants** to see your collection and upcoming tasks. Each card shows a cover photo or placeholder, the plant's name, its last recorded watering, and its next reminder if one exists. An empty collection offers an Add plant action. A plant with no watering history shows “No watering logged.” Search by name or narrow the collection by location.

Choose **Add plant**, give it a display name, and save. Common name, scientific name, acquisition date, location, pot size and material, substrate, notes, and photos are optional. Two plants of the same species have separate identities. Moving “Monstera · kitchen” to the living room or renaming it preserves its history.

- **On a phone**, tapping a card opens the profile. Returning to the collection preserves the current search and scroll position.
- **On a tablet**, the app runs with the phone layout. A layout with the collection and profile side by side is postponed.
- **To archive**, choose a reason such as gifted, died, or no longer in the collection. Hide the plant from active care, stop its reminders, and preserve its journal and photos. Restoring it brings it back without firing old reminders.

### FR-02 · Record care or observations

Open a plant and choose **Add entry**. Select a category, confirm when it happened, and save. A quick watering needs no note or photo. For more detail, write a note or attach several photos.

Every entry has the same fields: a type, a date and time, and an optional note. Details such as a water amount or a pot size go in the note. Separate fields for them can be added later if a feature needs to sort, chart, or compare those values. The table suggests what a note might mention for each type.

| Entry type | Details to mention in the note | Example |
| --- | --- | --- |
| Watering | Amount, unit, method | “Bottom-watered the African violet for 15 minutes.” |
| Fertilizing | Product, amount or dilution | “Used the new fertilizer today.” |
| New leaves / leaf loss | Count, location, condition | “Two new leaves, one older leaf dropped.” Use separate entries for gains and losses. |
| Symptoms | Visible signs, affected part, severity, suspected cause | “Pale patches on the underside. Cause unknown.” |
| Pest sighting | Suspected pest, affected area, extent | “Fine webbing on two croton leaves.” |
| Treatment | Action taken, product, follow-up notes | “Cleaned the affected leaves. Recheck Friday.” |
| Recovered | How the plant looks now, what worked | “No mites for two weeks. Soap did it.” |
| Repotting | Old and new pot, substrate, root observations | “Moved from 12 cm to 16 cm. Added bark to the mix.” |
| Pruning | What was removed and why | “Removed two damaged stems.” |
| Relocation | Previous and new location | “Moved from the kitchen counter to the east window.” |
| Propagation | Method and number of cuttings | “Started three pothos cuttings in water.” |
| Flowering | Buds, flowers, date | “First violet bloom since spring.” |
| Observation | Free text and photos | “Soil still damp below the surface.” |

The profile opens to a chronological journal. Filters give watering, health, pests, new leaves, leaf loss, and repotting their own views of the same history. Clear a filter to see the surrounding context, such as a move shortly before leaf loss.

A backdated entry belongs on the day it happened. It keeps that local day even if the user later travels to another time zone. Editing or deleting it updates every view that uses it. Deleting the latest watering reveals the previous one. Confirm destructive actions before removing an entry or its photos.

#### Sick plants

A plant is **sick** when its journal has a pest sighting or symptoms with no later Recovered entry. Once a treatment follows the problem, the mark reads **In treatment** instead. A Recovered entry removes the mark. The plant's page and its card in the collection both show it.

- The mark is worked out from the journal and never stored. Order depends on when things happened, so adding, editing, backdating, or deleting an entry updates it.
- Only the user decides that a plant has recovered. Time passing or a treatment never removes the mark.
- A treatment alone, such as a preventive soap bath, does not mark a plant as sick. Neither does leaf loss or an observation.
- One Recovered entry closes every open problem of that plant. Following two problems separately belongs to health cases in FUT-02.

### FR-03 · Build a photo history

Take a photo or import one or more images from the device. Add them to a care entry or save a photo-only observation. There is no fixed per-plant limit beyond device storage.

Open **Photos** on the profile to browse by date. Tap an image to see it full size, jump to the associated entry, or set it as the cover. Changing the cover leaves the timeline intact. Removing one image from a multi-photo entry preserves its siblings and notes.

Saved photos should remain available offline even if the original is removed from the phone gallery. If access is denied or storage runs out, preserve the draft, explain which images failed, and let the user retry or save the text alone.

### FR-04 · Read the watering calendar

Switch between one plant and the whole collection. Pick a date to see the actual waterings, their times and notes, and any scheduled tasks. Distinct labels separate **logged** from **planned**, even when both fall on the same day. Tap a logged watering to inspect or correct the original entry.

The calendar counts recorded actions. Two waterings on one day remain two entries. A blank day means no watering was logged. It says nothing about whether the plant needed water.

### FR-05 · Schedule and resolve reminders

Choose **Remind me** from a profile, enter a task such as “Water this plant” or “Trim damaged leaves,” and select a local date and time. Choose a task type explicitly so the app knows whether completion should log care. A custom label and date and time pickers are enough for the MVP. Natural-language parsing is optional future work.

Choose a one-time reminder, a fixed schedule such as every Saturday, or an interval after a completed action. For example, if watering happens on Friday instead of Wednesday, “seven days after watering” next falls on Friday. A fixed Saturday soil check stays on Saturday.

| Action | Effect on the schedule | Effect on the journal |
| --- | --- | --- |
| Done | Resolve this occurrence and calculate the next one if recurring. | Confirm the action and time. A watering creates one watering entry. A generic task can close without an entry. |
| Snooze | Move this occurrence to a chosen time. | No care entry. |
| Soil still wet | Offer a later check. | Optionally save a soil observation. Never record watering. |
| Skip | Dismiss this occurrence. Keep the next fixed date or ask when to check again for a completion-based task. | No care entry. |
| Edit or cancel | Replace or remove the relevant pending notification. | Preserve all past entries. |

If a watering is logged manually while a matching reminder is due, offer to satisfy it with that entry. Repeated taps must never create duplicates. Dismissing a notification leaves the task available in the app. If notifications are disabled, show upcoming and overdue tasks in the app and explain how to enable alerts.

### FR-06 · Persistence and ownership

All core workflows must work without network access or sign-in. Store records and photos on the device. Show a save failure and keep unsaved input available for retry. Never display a failed write as completed care. Until backup and restore ship, make clear that uninstalling the app or clearing its storage can erase the journal.

### Shared rules across features

| Record | Identity and behavior |
| --- | --- |
| Plant | A stable identifier distinguishes specimens even if names match. Archiving preserves the identifier and all historical links. |
| Journal entry | Belongs to one plant. The time care happened determines its position in history. Creation and edit times must not move an entry to today. |
| Photo | Belongs to a journal entry, including a photo-only observation. The cover references a photo. Removing the cover must leave a usable placeholder. |
| Reminder | Belongs to a plant. Stores task type, label, due time, and recurrence. A recurring reminder can have many individual occurrences. |
| Occurrence | Represents a single due task. A completed occurrence links to at most one matching care entry. Snoozing changes its due time without creating another occurrence. |

### Acceptance checks

| ID | Requirement | Test and observable result |
| --- | --- | --- |
| AC-01 | FR-01 | Start with an empty collection. Save two plants with the same display name. They open independently and each shows no recorded watering. |
| AC-02 | FR-02, FR-06 | In airplane mode, water one of those plants with no optional fields. Close and reopen LeafNote. Only that plant has a watering and a last-watered date. |
| AC-03 | FR-01 | Open the collection and a profile on a phone. Rotate it while entering a watering note. The selected plant and draft survive, and Save remains reachable. |
| AC-04 | FR-01 | Rename and relocate a plant. Find it by its new name and location. Archive and restore it. Its prior entries remain accessible throughout. |
| AC-05 | FR-02 | Record a pest sighting, treatment, new leaf, leaf loss, and repotting. Filter for pests, then clear the filter. The complete chronology returns. |
| AC-06 | FR-02, FR-04 | Log waterings for Monday and Friday. Correct Friday to Sunday of the previous week. Monday becomes the latest. Delete Monday and verify Sunday is now latest in every view. |
| AC-07 | FR-04 | Record two waterings on one day for one plant. Switch between collection and plant calendars. Both entries remain individually editable and belong to the correct plant. |
| AC-08 | FR-03, FR-06 | Save a camera photo and two imported images on one observation. Remove the source images from the device gallery. Restart offline and open all three from the journal and gallery. |
| AC-09 | FR-03 | Set a cover, then remove that photo from the entry. Verify the placeholder, remaining images, and original note. |
| AC-10 | FR-03, FR-06 | Deny camera access or simulate a failed image write. The user sees the failure and can save the note without a broken photo reference. |
| AC-11 | FR-05 | Set a one-time trimming reminder for tomorrow at 10 AM. With alerts allowed, verify a local alert and the correct plant on opening it. Completing trimming leaves watering history unchanged. |
| AC-12 | FR-05 | Snooze a watering because the soil is damp. Check that no watering appeared. Complete the rescheduled task twice in quick succession. Exactly one watering appears. |
| AC-13 | FR-05 | Complete a seven-day watering reminder on Friday instead of Wednesday. The next one falls the following Friday. A separate fixed Saturday check remains on Saturday. |
| AC-14 | FR-05 | Log a watering directly while a matching reminder is due. Link the entry to the occurrence. It disappears from pending tasks and there is still only one watering. |
| AC-15 | FR-05 | Skip a fixed occurrence, edit the next time, then cancel the series. No obsolete notification fires and no care is logged. With alerts disabled, a new task remains visible in the app. |
| AC-16 | FR-01, FR-05 | Archive a plant with a pending reminder. Verify no alert fires. Restore it and verify old alerts do not replay. |
| AC-17 | FR-01–06 | Complete the brown-spot scenario offline on Android, restarting between sessions. Confirm that each view agrees about the plant, dates, photos, and outstanding tasks. |
| AC-18 | FR-02 | Log a pest sighting. The plant's page and card show Sick. Log a treatment, and both show In treatment. Log Recovered, and the mark disappears. Delete the Recovered entry, and In treatment returns. On another plant, log only a treatment. No mark appears. |

## Product decisions to confirm

The detailed defaults above are proposals for review. Resolve these questions before implementing the affected behavior. They do not block M1.

- **M3 — Imported photos.** Should a photo-only observation default to the capture date when available, or the import date?
- **M4 — Recurrence.** If the user edits or deletes a watering after resolving its reminder, should LeafNote offer to recalculate the next due date?
- **M4 — Notification timing.** What delivery tolerance is acceptable for a reminder scheduled at a specific time? Distinguish the saved due time from actual Android notification delivery.

## Future workflows (out of scope for MVP)

These are proposed extensions, with no promised delivery order. Each builds on a record the user already keeps. For example, the MVP can log a propagation. A later version can track each cutting independently.

### FUT-01 · Protect and move the journal

**Backup and restore.** Export a portable archive containing plant profiles, dated entries, reminder rules, and original photos. On another device, preview the plant and photo counts, review missing files or duplicate records, then confirm the import. Verify the restored journal before re-enabling reminders. A separate CSV export lets users analyze observations in a spreadsheet.

**Optional device sync.** Log a watering on the phone while offline, then see it on the tablet after reconnecting. Sync should preserve edits, flag conflicting changes, and avoid sending duplicate notifications across devices. Local-only use remains available. The storage provider and conflict resolution policy are open decisions.

### FUT-02 · Follow a plant over time

**Growth albums.** Choose a monthly photo reminder, use the previous photo as a framing reference, and record height and leaf count. Select two dates for side-by-side comparison or turn the album into a timelapse. Mark milestones such as the first fenestrated monstera leaf or the first flower after repotting.

**Health cases.** The MVP marks a plant as sick until it recovers, without telling problems apart. Cases follow each problem on its own. Start a case from a symptom or pest entry. For a croton with suspected spider mites, attach the first photos, link later inspections and treatments, and schedule a recheck. Record whether symptoms improved, stayed the same, or worsened. Close the case with an outcome or reopen it if the problem returns. A suspected cause can remain unconfirmed throughout.

**Propagation and genealogy.** Log three cuttings from one pothos. Give each its own progress record from cutting to first roots to potting. Promote a rooted cutting into a plant profile without losing its parent link or early photos. Mark another as gifted and the third as unsuccessful. The family tree should still show all three outcomes.

**Collection archive.** Browse plants by outcome, including gifted plants and a memorial view for plants that died. Review their last care entries and add a final note. A gifted plant should never count as a loss in survival statistics.

### FUT-03 · Learn from observations

**Care experiments.** Start with a question such as “Does this croton grow more leaves closer to the window?” Choose a baseline period, link the relocation, and schedule a review in four weeks. Compare new leaves, leaf loss, and photos before and after. Record other changes such as repotting and write a conclusion. LeafNote should make uncertainty visible when several things changed at once.

**Environmental history.** Group plants by room, shelf, or window. Record temperature, humidity, light exposure, and soil moisture with timestamps and units. A room reading can apply to plants present at the time. Moving a plant should preserve the conditions it experienced in its old location. Later, show manual and sensor readings together with their sources.

**Substrate recipes.** Save an aroid mix by volume and select it during repotting. For a four-liter batch of a 40/30/20/10 mix, show 1.6 L, 1.2 L, 0.8 L, and 0.4 L of the respective ingredients. Save the proportions used with the repotting entry so later recipe edits don't rewrite history.

**Personal care guides and custom entries.** Promote useful observations into a plant's care notes, with links back to the evidence. Create a recurring entry type such as “Rotated pot” or “Checked roots,” then filter the journal by it without having to search free text.

**Statistics.** Select a plant, location, or date range and inspect the entries behind each figure. Show watering intervals, leaf gains and losses, flowering milestones, seasonal growth, pest recurrence, time between repottings, and propagation outcomes. Calculate watering intervals from actual waterings. Keep unrecorded measurements distinct from zero, and show cuttings still rooting separately from successes and failures.

### FUT-04 · Care for a collection

| Feature | Example workflow |
| --- | --- |
| Bulk logging | Select plants on the kitchen shelf, deselect the two still damp, and log watering for the rest. Each plant gets an independently editable entry. |
| QR labels | Print a label for each pot. Scan it to open the linked profile and log care. Reassign the label when a pot is reused without transferring the old plant's history. |
| Vacation mode | Choose travel dates, review due tasks, and share a checklist organized by location with a caretaker. Reconcile what they actually completed when you return. |
| Calendar integration | Opt in to showing selected tasks on the device calendar. Rescheduling updates the existing calendar item. Passing its due date never creates a journal entry. |
| Home screen widget | Review today's tasks, open the right profile, or confirm a quick watering without searching the collection. |
| Supplies and expenses | Record a purchase of pots, fertilizer, or substrate. Deduct supplies when used and review spending by month or category without counting the same purchase twice. |
| Wishlist | Save a species, notes, and an optional target price. When acquired, turn the item into a plant profile and optionally record its cost. |

### FUT-05 · Optional smart pots

Start with one pot and read-only monitoring. Pair a controller to a plant, review its latest readings and their age, and choose how much control to delegate. If the plant changes pots, retain the original assignment dates so older readings stay with the correct plant.

| Mode | When a user-defined condition is met |
| --- | --- |
| Monitor | Store the reading and show it in the plant's history. |
| Notify | Send an alert so the grower can inspect the plant. |
| Approval | Propose watering and wait for explicit confirmation. |
| Automatic | Allow the controller to water within configured local safeguards. |

A possible prototype uses an ESP32, a capacitive moisture sensor, temperature and humidity sensing, a light sensor, a reservoir sensor, a pump, and a manual button. Bluetooth provisioning and MQTT messaging through an optional home gateway are candidates. No hardware or network service is required for ordinary journaling.

The controller should enforce local limits on pump runtime and watering frequency, stop on an empty reservoir, and inhibit automatic watering when readings are stale or invalid. A manual stop should remain available even when the phone is offline.

**A command is not a completed watering.** Keep requested, failed, and confirmed actions distinct. When a pot confirms completion, add one watering to the existing journal with its source and actual time. If the device reconnects and resends the same event, keep a single entry. Record delivered volume only when measured. A failed attempt should surface for review without changing the last watering date.
