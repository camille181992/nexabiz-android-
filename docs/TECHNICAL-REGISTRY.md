# NexiaBiz – Technical Registry

## 1. Project Identity

- Application: NexiaBiz
- Business context: BENCIA MULTI SERVICES
- Repository: camille181992/nexabiz-android-
- Frontend: index.html
- Backend: Supabase
- Database project: Nexabiz

## 2. Architecture Principles

- Supabase manages authentication, database, security and server-side logic.
- GitHub manages frontend code, documentation, tests and deployment.
- All businesses must have isolated data.
- A business may operate multiple sectors and activities.
- A business may activate only modules allowed by its subscription.
- User permissions determine which actions each person can perform.
- Existing security policies must never be weakened to simplify development.

## 3. Change Control Rules

1. Review the existing architecture before making changes.
2. Record every database migration.
3. Never recreate an existing table without proof that it is necessary.
4. Test changes before production deployment.
5. Preserve all validated features.
6. Record known problems and pending tasks.
7. Update this registry after important changes.

## 4. Current Database Inventory

Existing tables:

- audit_logs
- branches
- business_members
- businesses
- employees
- memberships
- organizations
- products
- sales
- business_sectors
- business_categories
- business_activities

The three business catalog tables were created on 2026-12-22.

Do not recreate these tables.

## 5. Security Requirements

- Row Level Security (RLS) must remain enabled.
- Business data must remain isolated by business.
- Only authorized administrators may manage sensitive access settings.
- Employee access must be explicitly authorized.
- Audit logs must not be directly editable by ordinary users.
- Database triggers protecting business identity and access must be preserved.

## 6. Development Status

- Supabase database foundation: established.
- Authentication foundation: established.
- Employee management foundation: established.
- Sector/category/activity catalogs: created.
- Catalog population: pending.
- Module architecture: pending.
- Subscription architecture: pending.
- Automated testing: pending.
- Final interface improvements: pending.
- ## 7. Quality Control

Every change must follow this process:

1. Identify the affected files, tables and functions.
2. Check dependencies before modifying anything.
3. Record the proposed change.
4. Review security and data integrity risks.
5. Apply the change.
6. Run the relevant automated tests.
7. Verify that existing features still work.
8. Record the result and update this registry.

## 8. Version History

### 2026-12-22
- Created the initial Technical Registry.
- Recorded the existing database foundation.
- Established change-control and quality-control principles.

## 9. Important Rule

No validated database structure, security policy, trigger or application feature may be removed or modified without reviewing its dependencies and documenting the reason.
