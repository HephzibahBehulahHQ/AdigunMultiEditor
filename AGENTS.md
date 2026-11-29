# Canvas component rules

- Start the workspace at 100% zoom. Every placed component must render at readable engineering scale without zooming. Thumbnail scaling belongs only in the library preview.
- Use the original, component-specific artwork and terminal definitions. Generic blocks, icon-sized canvas symbols, and placeholders are prohibited.
- Standard two-terminal electrical symbols must span 96–120 px, using grid-aligned terminal positions. Space adjacent pins on multi-pin symbols at least 20 px apart. Snap component origins, terminals, and wire vertices to the 20 px engineering grid.
- Every placed component must expose its source properties for editing and its actual terminals for wiring. Wires must stay attached during move, rotate, and mirror operations.
- Before merging each catalog batch, verify at 100% that its symbols are legible, their properties can be edited, and their terminals can be wired. Verify the supported source behavior wherever it affects continuity or simulation.
