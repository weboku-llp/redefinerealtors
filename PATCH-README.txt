REDEFINE REALTORS PROPERTY PAGE PATCH

Files:
- src/app/properties/page.tsx
- src/components/book-property-visit-form.tsx (new)
- src/app/globals.css
- src/components/sahu-pearl-property-page.tsx

Apply:
1. Extract this ZIP into the root of your existing redefine-realtors-replica project.
2. Allow overwrite only for the two existing source files listed above. The new form component will be added.
3. Run: pnpm build
4. If build succeeds: pnpm dev
5. Check /properties/ and each property detail route.

The Book a Property Visit form validates required fields in the browser and opens a prefilled WhatsApp message to the existing business number. The project ZIP contained no enquiry API route or fetch/axios submission integration, so this patch does not pretend to submit to a backend.

No property descriptions, pricing, RERA details, project routes, or Blogs files are changed.
