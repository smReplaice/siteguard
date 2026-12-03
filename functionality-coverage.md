# SiteGuard functionality coverage

This is a frontend demonstration with local IndexedDB persistence. No requirement is marked fully complete: production permissions, individual schema validations, canonical deep links and specialised workflows are not yet implemented.

Verified: observation creation → corrective action → evidence → verification → closure, register read-back after refresh, quality matrix cell → original requirement drawer, desktop/mobile layout.

Shared components: AppShell, Register, RecordDrawer, CreateModal, Status, QualityMatrix. Records are held in one repository and shared across workspaces.

Not implemented: backend authentication or permissions, live integrations, independent credential documents, induction quiz/player, kiosk, advanced ITP builders, booking collision checks, immutable inspection results, offline synchronisation, signatures, regulator actions and handover bundle generation.

| Screen | Name | Intended pattern | Brief route / parent | Implementation status |
|---|---|---|---|---|
| 1 | Portfolio Dashboard | Primary page. | /siteguard/overview | Partial — dashboard includes illustrative metrics and charts |
| 2 | Project Dashboard | Scoped view of Screen 1. | Within parent workspace | Partial — dashboard includes illustrative metrics and charts |
| 3 | My Tasks | Primary page. | /siteguard/tasks | Partial — aggregated shared register; ownership filters not enforced |
| 4 | Notification Centre | Global drawer. | Within parent workspace | Partial — notification drawer; no escalation / snoozing |
| 5 | Employer Register | Primary page. | /siteguard/employers | Partial — shared register / record UI only |
| 6 | Create Employer | Modal or guided creation drawer. | Within parent workspace | Partial — shared register / record UI only |
| 7 | Employer Profile | Canonical record workspace. | /siteguard/employers/:id | Partial — shared register / record UI only |
| 8 | Employer Compliance | Tab within Screen 7. | Within parent workspace | Not implemented |
| 9 | Employer Personnel | Tab within Screen 7. | Within parent workspace | Not implemented |
| 10 | Employer Performance | Tab within Screen 7. | Within parent workspace | Not implemented |
| 11 | New Worker Registration | Guided form. | Within parent workspace | Partial — shared register / record UI only |
| 12 | All Personnel | Primary register. | /siteguard/personnel | Partial — shared register / record UI only |
| 13 | Worker Profile | Canonical record workspace. | /siteguard/personnel/:id | Partial — shared register / record UI only |
| 14 | Personnel Awaiting Approval | Saved filtered view of Screen 12. | Within parent workspace | Partial — shared register / record UI only |
| 15 | Approved Personnel | Saved filtered view of Screen 12. | Within parent workspace | Partial — shared register / record UI only |
| 16 | Rejected Personnel | Saved filtered view of Screen 12. | Within parent workspace | Partial — shared register / record UI only |
| 17 | Expired Licences | Saved filtered view of Screen 12. | Within parent workspace | Partial — shared register / record UI only |
| 18 | Expired Licences in Use | Saved filtered view of Screen 12. | Within parent workspace | Partial — shared register / record UI only |
| 19 | Credential Verification | Reusable verification drawer. | Within parent workspace | Not implemented |
| 20 | Induction Template Builder | Full-page editor. | /siteguard/inductions/templates/:id | Not implemented |
| 21 | Induction Training Player | Dedicated worker-facing workspace. | Within parent workspace | Not implemented |
| 22 | Induction Quiz | Step within Screen 21. | Within parent workspace | Not implemented |
| 23 | Induction Approval | Review drawer or tab within Screen 13. | Within parent workspace | Not implemented |
| 24 | Induction History | Tab within Screen 13. | Within parent workspace | Not implemented |
| 25 | Site Sign-in Kiosk | Dedicated tablet interface. | /siteguard/kiosk/:gateId | Not implemented |
| 26 | Sign-in Register | Primary page. | /siteguard/access | Partial — shared register / record UI only |
| 27 | Visitors | Filtered view of Screen 26. | Within parent workspace | Not implemented |
| 28 | Live Headcount | View within Screen 26. | Within parent workspace | Not implemented |
| 29 | Gate Management | Configuration tab within Site Access. | Within parent workspace | Not implemented |
| 30 | Emergency Muster | Dedicated emergency workspace. | Within parent workspace | Not implemented |
| 31 | SWMS Register | Primary page. | /siteguard/swms | Partial — shared register / record UI only |
| 32 | SWMS Submission | Create/edit workspace. | Within parent workspace | Not implemented |
| 33 | SWMS Review | Canonical SWMS detail workspace in review mode. | /siteguard/swms/:id | Not implemented |
| 34 | Worker SWMS Acknowledgement | Worker-facing view of the approved SWMS version. | Within parent workspace | Not implemented |
| 35 | Outstanding SWMS Signatures | Filtered acknowledgement tab within Screen 33 or Screen 31. | Within parent workspace | Not implemented |
| 36 | SWMS Version History | Tab within Screen 33. | Within parent workspace | Not implemented |
| 37 | SDS Register | Primary page. | /siteguard/sds | Partial — shared register / record UI only |
| 38 | Chemical Profile | Canonical record workspace. | /siteguard/sds/:id | Not implemented |
| 39 | Submit SDS | Creation drawer. | Within parent workspace | Not implemented |
| 40 | SDS Review | Verification drawer within Screen 38. | Within parent workspace | Not implemented |
| 41 | Chemical Storage Locations | View within Screen 37. | Within parent workspace | Not implemented |
| 42 | Safety Plan Register | Primary page. | /siteguard/safety-plans | Partial — shared register / record UI only |
| 43 | Safety Plan Editor | Full-page document and structured form editor. | Within parent workspace | Not implemented |
| 44 | Safety Plan Submission | Submission action within Screen 43. | Within parent workspace | Not implemented |
| 45 | Safety Plan Approval | Review mode within the canonical safety plan workspace. | Within parent workspace | Not implemented |
| 46 | Pre-start Register | Primary workspace tab. | /siteguard/prestarts-meetings | Partial — shared register / record UI only |
| 47 | Create Pre-start | Mobile-friendly guided form. | Within parent workspace | Not implemented |
| 48 | Meeting Register | Tab within Screen 46. | Within parent workspace | Partial — shared register / record UI only |
| 49 | Meeting Detail | Canonical meeting workspace. | Within parent workspace | Not implemented |
| 50 | Meeting Attendance | Tab or attendance drawer within Screen 49. | Within parent workspace | Not implemented |
| 51 | Permit Register | Primary page. | /siteguard/permits | Partial — shared register / record UI only |
| 52 | Permit Request | Guided form. | Within parent workspace | Partial — shared register / record UI only |
| 53 | Permit Approval | Review mode within Screen 55. | Within parent workspace | Not implemented |
| 54 | Active Permit Board | Alternate view of Screen 51. | Within parent workspace | Not implemented |
| 55 | Permit Detail | Canonical record workspace. | /siteguard/permits/:id | Partial — shared register / record UI only |
| 56 | Permit Closure | Closure workflow within Screen 55. | Within parent workspace | Not implemented |
| 57 | Permit Zone Map | Map or floor-plan view within Screen 51. | Within parent workspace | Not implemented |
| 58 | Equipment Register | Primary page. | /siteguard/equipment | Partial — shared register / record UI only |
| 59 | Equipment Induction | Guided creation and compliance form. | Within parent workspace | Partial — shared register / record UI only |
| 60 | Equipment Detail | Canonical workspace. | /siteguard/equipment/:id | Partial — shared register / record UI only |
| 61 | Equipment Inspections | Tab within Screen 60. | Within parent workspace | Not implemented |
| 62 | Maintenance | Tab within Screen 60. | Within parent workspace | Not implemented |
| 63 | Operator Eligibility | Tab within Screen 60. | Within parent workspace | Not implemented |
| 64 | Logistics Calendar | Primary page. | /siteguard/logistics | Partial — shared register / record UI only |
| 65 | Booking Request | Modal or drawer. | Within parent workspace | Partial — shared register / record UI only |
| 66 | Resource Management | Settings tab within Screen 64. | Within parent workspace | Not implemented |
| 67 | Delivery Register | Tab within Screen 64. | Within parent workspace | Not implemented |
| 68 | Inspection Register | Primary page. | /siteguard/inspections | Partial — shared register / record UI only |
| 69 | Active Inspections | Filtered view of Screen 68. | Within parent workspace | Partial — shared register / record UI only |
| 70 | Completed Inspections | Filtered view of Screen 68. | Within parent workspace | Partial — shared register / record UI only |
| 71 | Create Inspection | Creation drawer. | Within parent workspace | Partial — shared register / record UI only |
| 72 | Inspection Execution and Detail | Canonical inspection workspace. | /siteguard/inspections/:id | Partial — shared register / record UI only |
| 73 | Inspection Template Builder | Full-page reusable form builder. | Within parent workspace | Not implemented |
| 74 | Inspection Schedule | Calendar view of Screen 68. | Within parent workspace | Not implemented |
| 75 | Observation Register | Primary page. | /siteguard/observations | Partial — shared register / record UI only |
| 76 | Create Observation | Reusable mobile-first form. | Within parent workspace | Partial — shared register / record UI only |
| 77 | Observation Detail | Canonical record drawer with optional full-page mode. | /siteguard/observations/:id | Partial — shared register / record UI only |
| 78 | Observation Rectification | Action panel within Screen 77. | Within parent workspace | Partial — shared register / record UI only |
| 79 | Observation Verification | Review panel within Screen 77. | Within parent workspace | Partial — shared register / record UI only |
| 80 | Incident Register | Primary page. | /siteguard/incidents | Partial — shared register / record UI only |
| 81 | Report Incident | Guided incident intake form. | Within parent workspace | Partial — shared register / record UI only |
| 82 | Incident Investigation | Canonical incident workspace. | /siteguard/incidents/:id | Partial — shared register / record UI only |
| 83 | Regulator Notifications | Restricted tab within Screen 82. | Within parent workspace | Not implemented |
| 84 | Injury Register | Restricted tab within Screen 80. | Within parent workspace | Not implemented |
| 85 | Restricted Injury Case Detail | Dedicated restricted record workspace. | /siteguard/injuries/:id | Not implemented |
| 86 | Silica Register | Primary workspace tab. | /siteguard/environment | Partial — shared register / record UI only |
| 87 | Silica Assessment | Guided assessment and detail workspace. | Within parent workspace | Not implemented |
| 88 | Exposure Monitoring | Tab within the relevant assessment or environmental workspace. | Within parent workspace | Not implemented |
| 89 | Environmental Register | Tab within Screen 86. | Within parent workspace | Partial — shared register / record UI only |
| 90 | Environmental Incident | Environmental variant of the common incident form and detail workspace. | Within parent workspace | Not implemented |
| 91 | Daily Site Diary Register | Primary page. | /siteguard/site-diary | Partial — shared register / record UI only |
| 92 | Daily Diary Detail | Canonical daily workspace. | /siteguard/site-diary/:date | Partial — shared register / record UI only |
| 93 | Employer Diary Entry | Role-specific entry form inside Screen 92. | Within parent workspace | Partial — shared register / record UI only |
| 94 | Supervisor Diary Entry | Role-specific entry form inside Screen 92. | Within parent workspace | Partial — shared register / record UI only |
| 95 | Daily Photo Gallery | Tab within Screen 92 or gallery view within Screen 91. | Within parent workspace | Not implemented |
| 96 | Quality Dashboard | Primary page. | /siteguard/quality | Partial — shared register / record UI only |
| 97 | ITP Register | Primary workspace. | /siteguard/quality/itp | Partial — shared register / record UI only |
| 98 | ITP Builder | Full-page structured editor. | Within parent workspace | Not implemented |
| 99 | ITC Builder | Quality-specific mode of Screen 73. | Within parent workspace | Not implemented |
| 100 | Quality Matrix | Primary interactive workspace. | /siteguard/quality/matrix | Partial — shared register / record UI only |
| 101 | Programme Linkage | Tab within Screen 97 and alternate view of Screen 100. | Within parent workspace | Partial — shared register / record UI only |
| 102 | Hold Point Register | Filtered control-point view within the quality workspace. | Within parent workspace | Partial — shared register / record UI only |
| 103 | Witness Point Register | Alternate filtered view using the same control-point register as Screen 102. | Within parent workspace | Not implemented |
| 104 | NCR Register | Primary workspace. | /siteguard/quality/issues | Partial — shared register / record UI only |
| 105 | Create NCR | Guided form. | Within parent workspace | Partial — shared register / record UI only |
| 106 | NCR Technical Review | Canonical NCR workspace. | /siteguard/quality/ncr/:id | Partial — shared register / record UI only |
| 107 | NCR Rectification | Action panel within Screen 106. | Within parent workspace | Partial — shared register / record UI only |
| 108 | Defect Register | Tab within Screen 104. | Within parent workspace | Partial — shared register / record UI only |
| 109 | Defect Detail | Canonical defect workspace. | /siteguard/quality/defects/:id | Partial — shared register / record UI only |
| 110 | Floor-plan Defects | Alternate visual view of Screen 108. | Within parent workspace | Not implemented |
| 111 | Material Register | Primary workspace. | /siteguard/quality/materials | Partial — shared register / record UI only |
| 112 | Material Approval | Canonical material detail and review workspace. | Within parent workspace | Partial — shared register / record UI only |
| 113 | Material Batch Register | Tab within Screen 111. | Within parent workspace | Not implemented |
| 114 | Test Results | Tab within Screen 111 and contextual view within ITP records. | Within parent workspace | Not implemented |
| 115 | Handover Requirements | Primary workspace. | /siteguard/quality/handover | Partial — shared register / record UI only |
| 116 | Handover Pack | Generation and preview workspace within Screen 115. | Within parent workspace | Not implemented |
| 117 | Reports and Insights Centre | Primary page. | /siteguard/reports | Partial — shared register / record UI only |
| 118 | Compliance Rules | Settings tab. | /siteguard/settings/compliance | Not implemented |
| 119 | Roles and Permissions | Settings tab. | Within parent workspace | Not implemented |
| 120 | Workflow Configuration | Settings tab. | Within parent workspace | Not implemented |
| 121 | Risk Matrix | Settings tab. | Within parent workspace | Not implemented |
| 122 | Notification Configuration | Settings tab. | Within parent workspace | Partial — shared register / record UI only |
| 123 | Audit Log | Management register. | Within parent workspace | Not implemented |
| 124 | Integrations | Settings tab. | Within parent workspace | Partial — shared register / record UI only |
