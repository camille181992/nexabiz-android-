# NexiaBiz – Database Registry

## 1. Database Identity

- Platform: Supabase
- Project: Nexabiz
- Application: NexiaBiz
- Initial business: BENCIA MULTI SERVICES

## 2. Database Rules

- PostgreSQL is the database engine.
- Row Level Security (RLS) must remain enabled.
- Every business must access only its authorized data.
- Existing tables must not be recreated.
- Existing security policies must not be weakened.
- Database changes must use documented migrations.

## 3. Existing Tables

### Core business tables

- businesses
- organizations
- branches
- business_members
- memberships

### Operations

- employees
- products
- sales
- audit_logs

### Business activity catalogs

- business_sectors
- business_categories
- business_activities

## 4. Database Protection

- Business identity protection.
- Business membership access protection.
- Employee access protection.
- Last administrator protection.
- Audit logging.
- Business-scoped data relationships.
- ## 5. Main Database Relationships

- Each business belongs to an organization.
- Each branch belongs to a business and organization.
- Business members are linked to businesses and authenticated users.
- Employees belong to a business.
- Products belong to a business.
- Sales belong to a business.
- Sales may reference products belonging to the same business.
- Audit logs belong to an organization and business.
- Business categories belong to sectors.
- Business activities belong to categories.

## 6. Multi-Tenant Isolation

NexiaBiz must support multiple independent businesses.

- Each business must have its own data.
- One organization may manage multiple businesses.
- One business may have multiple branches.
- Users may only access businesses where they have authorized membership.
- Relationships between records must prevent cross-business data access.

## 7. Existing Security Functions

The following security functions already exist:

- has_business_role
- is_business_admin
- is_business_member
- is_admin_employee
- is_org_admin

Do not recreate or replace these functions without reviewing their current definitions and dependencies.
## 8. Existing Database Triggers

- protect_business_member_access_fields
- protect_employee_access_fields
- protect_last_org_admin
- protect_business_id
- protect_business_identity
- log_sale_activity
- capture_audit_employee_code
- protect_last_business_admin

These triggers protect access, business identity, administrator integrity and audit history.

Do not remove or disable them without a documented security review.

## 9. Migration Management

Every database modification must:

1. Have a unique migration identifier.
2. Include a clear description.
3. Identify affected tables and functions.
4. Preserve existing records.
5. Include security checks.
6. Be tested before production use.
7. Be recorded in the migration ledger.

## 10. Pending Database Work

- Populate the sector catalog.
- Populate the category catalog.
- Populate the activity catalog.
- Design the module catalog.
- Design subscription and plan tables.
- Design secure business onboarding.
- Establish automated database tests.

## 11. Important Rule

This registry documents the known database structure. Before any database modification, verify the actual Supabase schema and compare it with this registry.

Never assume that a proposed object does not already exist.
