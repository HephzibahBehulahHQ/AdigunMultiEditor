# AdigunMultiEditor
## Verified Pages publication

The repository stays private and uses GitHub Actions as the existing Pages publishing source. `scripts/stage-pages.mjs` copies only tracked public application assets into a fresh output directory. New public asset locations must be added to its reviewed allowlist; internal notes and review files stay out of the site. Run `node --test scripts/stage-pages.test.mjs` and test the staged editor before release.

The publisher checks that Pages already has the original `CNAME` configured, archives the approved well-known metadata explicitly, and publishes only current main. It does not configure domains or DNS. The final live entry and metadata must match source bytes. Standard Pages archiving excludes hidden paths, so the verified TAR is uploaded directly. Required notification permission is documented in the corporate public-product automation guide; a notice without that credential is not proof of dispatch.
