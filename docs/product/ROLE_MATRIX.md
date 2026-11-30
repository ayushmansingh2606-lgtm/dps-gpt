# Role and Data Access Matrix — Draft

These are illustrative **proposed** access rules. An authorized school administrator must approve final entitlements.

| Role | Potential allowed information | Explicit denial examples |
|---|---|---|
| Student | own timetable, assigned coursework, approved announcements | other students' records |
| Guardian | records of verified linked children | unlinked students/teachers' private records |
| Teacher | assigned class information and approved notices | unassigned class/other staff HR records |
| Principal | institution-authorized operational and aggregate reports | unrelated-campus or unrestricted child records |
| Admin | tasks within assigned department and campus | finance/HR/student data outside granted scopes |
| HR | approved staff management data | student marks or family records |
| Accounts | approved fee/transaction information | unrelated clinical/academic records |
| Transport | route and operational schedules as authorized | student academic/financial records |
| Visitor | public admissions/calendar information | authenticated/internal data |
| Alumni | public alumni events and user-provided profile info | current student/parent records |

## Policy implementation
Decision inputs: verified subject; campus/tenant; approved role; linked child/class/resource; action type; row/object scope; source classification. Deny by default. Re-evaluate on every tool call, not only login.

## Mandatory negative tests
Try another student's ID; change campus; remove guardian relationship; expired session; nested document/tool retrieval; replayed approval; role switch; administrative prompt injection. All must deny unauthorized access.

## Sensitive operations
No messages, exports, payments or school-record changes without approved capabilities, explicit confirmation and audit trail.