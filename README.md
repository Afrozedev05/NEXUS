# NEXUS Demo Prototype

A local-only Next.js demonstration of hierarchical institutional workflows. No Supabase credentials or external services are required.

## Windows PowerShell

```powershell
# 1. Extract nexus-demo.zip
cd .\nexus-demo

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open http://localhost:3000.

## Demo accounts

Choose an identity on the login screen:
- System Administrator (System Owner)
- Dr. Meera Rao (Principal)
- Dr. Arvind Kumar (HOD · CSE)
- Dr. Nisha Menon (HOD · CSE-DS)
- Dr. Rahul Shetty (HOD · CSE-AIML)
- Prof. Kiran S (Faculty · CSE)
- Prof. Ananya P (Faculty · CSE-DS)
- Prof. Vivek R (Faculty · CSE-AIML)

## Suggested workflow demonstration

1. Sign in as Principal and create a circular for all departments.
2. As Principal, assign a task to Dr. Arvind Kumar (HOD · CSE).
3. Switch to HOD · CSE and assign a faculty task to Prof. Kiran S.
4. Switch to Prof. Kiran S, acknowledge, start and submit a task.
5. Switch back to HOD · CSE and approve or reject a submitted task.
6. Open Confidential Documents as different department accounts to show department filtering.
7. Open Audit Trail and select Verify integrity.

## Important prototype boundaries

- All records are stored in browser localStorage and are local to that browser profile.
- Role checks are client-side demonstration logic, not secure authorization.
- The SHA-256 hash chain is a tamper-evident demonstration, not a distributed blockchain or immutable server ledger.
- Confidential document cards are fictional metadata; no real confidential files are stored.
- The workspace and reports are illustrative seeded demo views.

For production, move all authorization and hash generation to trusted server-side code, use Supabase Auth and PostgreSQL Row Level Security, and store real documents in private buckets with signed access.
