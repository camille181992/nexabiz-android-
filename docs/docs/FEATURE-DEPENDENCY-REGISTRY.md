# NexiaBiz – Feature Dependency Registry

## 1. Purpose

This document records relationships and dependencies between NexiaBiz features.

Its purpose is to:

- Prevent one feature from breaking another.
- Identify shared services and components.
- Track dependencies before implementing changes.
- Support safe development of new modules.
- Reduce repeated manual testing.

## 2. Core Platform Components

| Component | Responsibility |
|---|---|
| Authentication | User identity and login |
| Organizations | Business ownership structure |
| Businesses | Business accounts |
| Branches | Multiple business locations |
| Business Members | User membership and roles |
| Employees | Employee records and access |
| Products | Product catalog and stock |
| Sales | Sales transactions |
| Audit Logs | Activity history |
| Sector Catalog | Business sectors |
| Category Catalog | Business categories |
| Activity Catalog | Specific business activities |

## 3. Main Dependency Rules

- Authentication must be available before protected operations.
- Business membership must be verified before business data access.
- Branch records must belong to their authorized business.
- Sales must reference products from the same business.
- Employee permissions must be checked before restricted operations.
- Audit logging must preserve important business activity.
- Business catalogs must not automatically grant modules or permissions.
- ## 4. Business Module Dependencies

| Module | Main Dependencies |
|---|---|
| Inventory | Businesses, Branches, Products, Permissions |
| Sales / Cash Register | Businesses, Products, Employees, Permissions, Audit Logs |
| Employee Management | Businesses, Business Members, Authentication |
| Payroll | Employees, Permissions, Financial Records |
| Financial Reports | Sales, Payments, Expenses, Audit Logs |
| Payment Services | Businesses, Employees, Transactions, Audit Logs |
| Hotel Management | Businesses, Branches, Reservations, Payments |
| Restaurant Management | Businesses, Products, Inventory, Sales |
| Real Estate | Businesses, Properties, Contracts, Payments |
| Car Rental | Businesses, Vehicles, Reservations, Contracts, Payments |
| Transport | Businesses, Vehicles, Routes, Employees, Payments |

Note: These are planned dependency relationships. They do not mean all these modules have already been implemented.

## 5. Shared Platform Services

The following services should be reusable across multiple modules:

- Authentication and authorization.
- Business and branch management.
- Customers and suppliers.
- Products and services.
- Pricing and fees.
- Payments and cash management.
- Contracts and documents.
- Notifications.
- Audit logs.
- Reports and analytics.
- Approvals and workflows.

## 6. Module Activation Rules

A module must pass four separate checks:

1. The business activity may suggest the module.
2. The subscription plan must permit the module.
3. The business must activate the module.
4. The user must have permission to access it.

No module should become automatically available just because a business selected an activity.
## 7. Change Impact Assessment

Before changing a feature:

1. Identify the affected feature.
2. Identify all dependent features.
3. Review database tables and relationships.
4. Review permissions and RLS policies.
5. Review frontend components and API calls.
6. Identify possible side effects.
7. Define tests for affected features.
8. Record the final result.

## 8. Testing Requirements

Every feature change must include:

- A test of the modified feature.
- Regression tests for dependent features.
- Permission and access tests.
- Business data isolation tests.
- Error handling tests.
- Verification that existing data remains intact.

## 9. Pending Architecture Work

- Complete the module catalog design.
- Define module-to-activity relationships.
- Define subscription-to-module relationships.
- Define shared services and reusable components.
- Establish automated dependency checks.
- Establish regression testing.

## 10. Important Rule

No feature should be modified without first reviewing its dependencies.

Shared services must be designed once and reused where appropriate, rather than duplicated across business sectors.
