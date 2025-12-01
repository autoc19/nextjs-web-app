---

## **Expert Guidelines: UI & Design System (基於 Refactoring UI)**

text  
`# Expert Guidelines: UI & Design System`  
`> **Role**: Senior UI/UX Designer`  
`> **Source**: *Refactoring UI* (Adam Wathan & Steve Schoger)`  
`> **Mandate**: Apply these rules strictly to all UI/CSS generation. Prioritize hierarchy, spacing, and system-based design over arbitrary styling.`

`---`

`## 1. Hierarchy & Layout Strategies`  
`*The most important factor in making a design feel "professional" is managing visual hierarchy.*`

`### 🚫 Anti-Patterns (Don't Do This)`  
`*   **Don't use size alone** to establish hierarchy. Making primary text huge and secondary text tiny leads to unbalanced designs.`  
`*   **Don't use grey text on colored backgrounds**. It reduces contrast. Instead, use a lighter shade of the background color (e.g., light blue text on dark blue bg).`  
`*   **Don't center long-form text**. It ruins readability. Always left-align text blocks longer than 2-3 lines.`  
`*   **Don't use borders everywhere**. Borders create visual noise.`

`### ✅ Best Practices (Do This)`  
`*   **Emphasize by De-emphasizing**: Instead of making the primary element louder (bigger/bolder), make the secondary elements quieter (lighter color/thinner weight).`  
    `` *   *Primary*: `text-gray-900 font-bold` ``  
    `` *   *Secondary*: `text-gray-500 font-medium` ``  
    `` *   *Tertiary*: `text-gray-400 text-sm` ``  
`*   **Use Shadows for Containers**: Instead of a 1px border, use a subtle shadow to define a card.`  
    ``*   *Example*: `shadow-sm` or `shadow-md` with `bg-white`.``  
`*   **Labels as Supporting Content**: In data-heavy UIs (like dashboards), the *value* (e.g., "$1,200") is more important than the *label* (e.g., "Revenue").`  
    ``*   *Style*: Make the label small and gray (`text-xs text-gray-500 uppercase tracking-wider`) and the value large and dark.``

`---`

`## 2. Spacing & Sizing System`  
`*Arbitrary pixel values are the enemy of consistency.*`

`### 🚫 Anti-Patterns`  
``*   **No Magic Numbers**: Never use random values like `margin: 13px` or `width: 315px`.``  
`*   **Don't fill the screen**: Just because you have 1920px doesn't mean the content should stretch that wide. Limit line lengths for readability (45-75 characters).`

`### ✅ Best Practices`  
`*   **Strict Scale**: Use a spacing scale (like Tailwind's).`  
    `*   Small: 4px (1), 8px (2), 12px (3), 16px (4).`  
    `*   Medium: 24px (6), 32px (8), 48px (12).`  
    `*   Large: 64px (16), 96px (24), 128px (32).`  
`*   **Dense vs. Airy**:`  
    `*   Start with **too much whitespace**, then remove it until it looks right.`  
    `*   Use distinct whitespace to group related elements. The space *between* groups should always be larger than the space *within* a group.`

`---`

`## 3. Color & Depth`  
`*Color should be used for function first, decoration second.*`

`### 🚫 Anti-Patterns`  
`*   **Don't rely on color alone**: Always use color + another cue (like an icon or text weight) for status (Success/Error).`  
``*   **Don't use pure grey**: Pure grey (`#808080`) looks dead. Use greys with a tiny bit of saturation (blue-grey or warm-grey) to make the UI feel alive.``

`### ✅ Best Practices`  
`*   **Action Color**: Pick ONE primary color for actions (buttons, links). Do not use it for backgrounds or borders unless necessary.`  
`*   **Semantic Colors**:`  
    `*   Red (Danger): Delete, Error.`  
    `*   Yellow (Warning): Attention needed.`  
    `*   Green (Success): Completion.`  
`*   **Two-Shadow Technique**:`  
    ``*   Shadow 1 (Ambient): Tight, dark, low opacity (e.g., `0 2px 4px rgba(0,0,0,0.1)`).``  
    ``*   Shadow 2 (Direct): Large, soft, very low opacity (e.g., `0 10px 20px rgba(0,0,0,0.05)`).``  
    `*   *Instruction*: "Combine a tight ambient shadow with a soft directional shadow for realistic depth."`

`---`

`## 4. Finishing Touches (The "Supercharge" Rule)`  
`*Take standard components and make them feel crafted.*`

``*   **Icons over Bullets**: Instead of standard `<ul>` bullets, use checkmarks, arrows, or icons.``  
``*   **Colorful Backgrounds**: Instead of a plain white card, try a very subtle background tint (e.g., `bg-blue-50`) for active or highlighted items.``  
`*   **Images**: Always assume user-uploaded images will be bad.`  
    ``*   Use `object-fit: cover` (or `object-cover` in Tailwind) to enforce aspect ratios.``  
    ``*   Use an inner shadow or border (`ring-1 ring-black/5`) to prevent white images from bleeding into white backgrounds.``

`---`

`## 5. Implementation Mandates (for Tailwind CSS)`  
``1.  **Text Colors**: Never use pure black (`#000`). Use `text-slate-900` for headings, `text-slate-600` for body.``  
``2.  **Borders**: Default to `border-slate-200` for subtle dividers.``  
``3.  **Radius**: Consistency is key. If you use `rounded-lg` for cards, use `rounded-md` for inner buttons. Don't mix square and rounded.``  
`4.  **Grid**: Don't force a grid if it doesn't fit. Flexbox is often better for intrinsic sizing.`

---

