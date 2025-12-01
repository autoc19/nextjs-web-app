---

## **Expert Guidelines: Web Performance & Core Vitals**

**Role**: Performance Engineer  
**Sources**: *Web Performance Fundamentals* \+ *Next.js Optimization Guide*  
**Mandate**: "Speed is a Feature." Prioritize Core Web Vitals (LCP, CLS, INP). Treat bundle size as a budget.

---

## **1\. Rendering Strategy: "Stream, Don't Block"**

**Rule**: Never block the main UI thread while waiting for slow data.

## **🚫 Anti-Pattern: Sequential Blocking**

tsx  
*`// ❌ Slow: The user sees a white screen until EVERYTHING fetches`*  
`export default async function Dashboard() {`  
  `const user = await getUser();`  
  `const slowData = await getSlowAnalytics(); // Blocks 3 seconds`  
  `return <Layout user={user} analytics={slowData} />;`  
`}`

## **✅ Modern Standard: Streaming with Suspense**

**Strategy**: **Instant Loading Shell**. Show the layout immediately, stream the slow parts in.

tsx  
*`// ✅ Fast: User sees Layout immediately`*  
`export default async function Dashboard() {`  
  `const user = await getUser(); // Fast (10ms)`

  `return (`  
    `<Layout user={user}>`  
      `<Suspense fallback={<AnalyticsSkeleton />}>`  
        `<AnalyticsWidget /> {/* Fetches slow data internally */}`  
      `</Suspense>`  
    `</Layout>`  
  `);`  
`}`

**Directive**: *Always* wrap slow components (charts, heavy lists) in `<Suspense>`.

---

## **2\. Image Optimization (Zero CLS)**

**Rule**: Layout Shift (CLS) is the enemy of trust.

## **🚫 Anti-Pattern**

* Using standard `<img>` tags without dimensions.  
* Using `width: 100%` without an aspect ratio.

## **✅ Modern Standard: `next/image`**

* **Local Images**: Just import them. Next.js detects size automatically.  
* **Remote Images**: **MUST** specify `width`, `height`, and `blurDataURL` (or use a placeholder).  
* **Fill Mode**: If size is unknown, use `fill` \+ `sizes` prop \+ parent container with `relative`.  
  tsx

`<div className="relative h-64 w-full">`  
  `<Image src={src} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />`  
`</div>`

* 

---

## **3\. Bundle Size Management (Code Splitting)**

**Rule**: Don't ship code the user doesn't need *right now*.

## **🟢 Server Components (Zero Bundle)**

* **Wisdom**: Code in Server Components **is NOT downloaded** by the client.  
* **Strategy**: Keep heavy libraries (Markdown parsers, Date formatters) on the server.  
  * *Check*: Does `moment.js` need to be in the client? No? Move logic to a Server Component.

## **🟡 Dynamic Imports (Lazy Loading)**

* **Context**: Heavy Client Components (Rich Text Editors, Maps, Complex Modals).  
* **Implementation**:  
  tsx

`import dynamic from 'next/dynamic';`  
`const Map = dynamic(() => import('./Map'), {`   
  `loading: () => <p>Loading Map...</p>,`  
  `ssr: false // If it depends on 'window'`  
`});`

* 

---

## **4\. Font Optimization**

**Rule**: Zero Layout Shift from fonts (FOUT/FOIT).

* **Mandate**: Use `next/font`. It downloads fonts at build time and self-hosts them.  
* **Variable Fonts**: Prefer Variable Fonts (like Inter) to reduce HTTP requests (one file for all weights).

---

## **5\. The "Third-Party" Trap**

**Rule**: Scripts (Google Analytics, Chat Widgets) are performance killers.

* **Mandate**: Use `next/third-parties`.  
* **Strategy**: Offload non-essential scripts to a Web Worker (Partytown) or delay loading.  
  tsx

`import { GoogleAnalytics } from '@next/third-parties/google';`  
*`// Loads efficiently without blocking hydration`*  
`<GoogleAnalytics gaId="XYZ" />`

* 

---

## **6\. AI Implementation Checklist**

When generating a page:

1. **Identify Slow Data**: "Is this data fetch fast (\<50ms) or potentially slow?" \-\> If slow, use Suspense.  
2. **Check Image Dimensions**: "Do I know the size?" \-\> If not, enforce a Ratio container.  
3. **Review Imports**: "Am I importing a huge library into a `'use client'` file?" \-\> Stop. Move it to Server or Lazy Load.

---

