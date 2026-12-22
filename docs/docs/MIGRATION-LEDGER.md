# NexiaBiz – Migration Ledger

## 1. Purpose

This document records every database migration performed on NexiaBiz.

Its purpose is to:

- Prevent duplicate SQL operations.
- Track completed database changes.
- Identify pending migrations.
- Preserve validated database structures.
- Maintain a reliable history of changes.

## 2. Migration Rules

1. Every migration must have a unique identifier.
2. Never execute the same migration twice without checking its effects.
3. Review existing tables, columns, functions and policies before modifying them.
4. Never delete production data without explicit approval.
5. Every migration must include security and integrity checks.
6. Record the result after execution.
7. Failed migrations must also be documented.

## 3. Project Information

- Application: NexiaBiz
- Database: Supabase / PostgreSQL
- Project: Nexabiz
- Initial business: BENCIA MULTI SERVICES
- Registry created: 2026-12-22
- ## 4. Completed Database Work

| ID | Migration / Change | Status |
|---|---|---|
| DB-001 | Core organizations and businesses structure | Completed |
| DB-002 | Business members and memberships | Completed |
| DB-003 | Products and sales tables | Completed |
| DB-004 | Employee management structure | Completed |
| DB-005 | Branches structure and business relationships | Completed |
| DB-006 | Audit logs and employee code tracking | Completed |
| DB-007 | Business access and security functions | Completed |
| DB-008 | Business protection triggers | Completed |
| DB-009 | Sector catalog table | Completed |
| DB-010 | Category catalog table | Completed |
| DB-011 | Activity catalog table | Completed |

Note: These entries document previously completed work. They are not new SQL instructions.

## 5. Existing Security Controls

- Row Level Security enabled on existing tables.
- Business-level data isolation.
- Administrator role protection.
- Employee access protection.
- Audit log protection.
- Business identity protection.
- Last administrator protection.

These controls must be preserved.
## 6. Pending Database Work

| ID | Planned Change | Status |
|---|---|---|
| DB-012 | Populate sectors, categories and activities | Pending |
| DB-013 | Design global modules catalog | Pending |
| DB-014 | Link activities to modules | Pending |
| DB-015 | Design subscription plans and entitlements | Pending |
| DB-016 | Design business onboarding | Pending |
| DB-017 | Implement automated database tests | Pending |
| DB-018 | Establish staging and production controls | Pending |

## 7. Migration Execution Record

For every future migration, record:

- Migration ID:
- Date:
- Description:
- Tables affected:
- Functions or triggers affected:
- Security impact:
- Execution result:
- Tests performed:
- Final status:

## 8. Important Rule

A migration marked Completed must not automatically be executed again.

Before running SQL, compare the proposed change with this ledger and the actual Supabase database.

Never mark a migration Completed without verifying its result.
