PURVANCHAL PAGE REPLICA PATCH

1. Extract this ZIP into the project root:
   C:\Users\AKASH\Desktop\redefine-realtors-replica

2. Open PowerShell in that project root and run:
   Set-ExecutionPolicy -Scope Process Bypass
   .\apply-purvanchal-patch.ps1

3. Verify:
   pnpm build

This adds a dedicated renderer for the Purvanchal slug only. The shared renderer
continues to serve The Elite, Eldeco, Omaxe and Sahu Pearl.

Assets are referenced from the same public source domain. The captured source
contains 12 amenity images, a banner, editorial visuals, a site-plan image,
four floor-plan carousel images and only one non-empty MP4 source. The other
three video slots in the captured DOM had empty src values, so they are not
rendered as empty players. Three FAQ entries had no answer text in the capture
and are kept without invented answers.
