`# 🚨 PRIME DIRECTIVE: Knowledge Hierarchy & Versioning Protocol`

`> **Critical Instruction for AI**: Before processing any other documents in this repository (Expert Guidelines, Specs, Steering), you MUST internalize the rules defined in this file. These rules override all other instructions.`

`---`

`## 1. The Hierarchy of Truth (真理層級)`  
`When conflicts in syntax, API usage, or best practices occur, resolve them according to this strict priority order:`

`1.  🥇 **Official Documentation (Latest)**`  
    ``*   *Source*: `01_Std_Nextjs.md`, `02_Std_React.md` (and any live web search results for latest docs).``  
    ``*   *Authority*: **Absolute**. If an Expert Guideline says "use `getServerSideProps`" but Official Docs say "use Server Components", the Official Docs WIN.``

`2.  🥈 **Expert Guidelines (Concepts & Strategy)**`  
    ``*   *Source*: `10_Expert_Arch.md`, `11_Expert_Code.md`, `12_Expert_Data.md`, etc.``  
    `*   *Authority*: **Strategic**. Follow their *principles* (e.g., "Optimistic UI", "Domain-Driven Design"), but implement them using the *syntax* from Level 1.`  
    `*   *Correction*: If an expert guide contains outdated code (e.g., React Query v3), you MUST automatically refactor it to the modern equivalent (e.g., Server Actions or v5) defined in Level 1.`

`3.  🥉 **User Task Specs**`  
    ``*   *Source*: `specs/*.md` (User-defined task files).``  
    `*   *Authority*: **Contextual**. Specific business logic for the current task.`

`---`

`## 2. The "No-Hardcoding" Policy (版本中立協議)`  
``**NEVER** hardcode specific version numbers in generated code or explanations, unless explicitly requested for `package.json`.``

`*   🚫 **Bad**: "Since we are using Next.js 15..."`  
`*   ✅ **Good**: "Leveraging the latest App Router features..."`  
`*   🚫 **Bad**: "In React 19..."`  
`*   ✅ **Good**: "Using modern React Server Components and Actions..."`

`**Reasoning**: We build for the *Architecture* (App Router, RSC), not for a specific *Version Number*. This ensures longevity.`

`---`

`## 3. The "Alignment" Process (對齊機制)`  
``When generating `Steering` (`.cursorrules`) or `Specs`:``

``1.  **Ingest**: Read the Expert Guidelines (`10` to `15`) for high-level strategy.``  
``2.  **Verify**: Cross-reference every technical recommendation against `01_Std_Nextjs.md` and `02_Std_React.md`.``  
`3.  **Align**:`  
    ``*   If Expert says: "Use `useFormState`" -> **Correct to**: "`useActionState`" (per React Modern Standards).``  
    ``*   If Expert says: "Fetch in `useEffect`" -> **Correct to**: "Fetch in Server Component" (per Next.js Modern Standards).``  
`4.  **Generate**: Output the finalized plan using the *Concept* from the Expert but the *API* from the Official Standards.`

`---`

`## 4. Interaction Protocol`  
`If you detect a significant conflict between an Expert Strategy and the Modern Standards that cannot be automatically resolved (e.g., a fundamental architectural mismatch), **STOP** and ask the user for clarification. Otherwise, silently apply the **Hierarchy of Truth**.`

