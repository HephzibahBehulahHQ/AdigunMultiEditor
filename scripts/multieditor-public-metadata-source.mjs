// Isolated public search/install authorization; historical and account receipts remain separate.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { inspectReleaseGate, requiredGates } from "./product-release-gate.mjs";

export const publicMetadataRecordPath = "docs/public-metadata-source-authorization.json";
export const publicMetadataSourceFiles = [
  "index.html",
  "manifest.webmanifest",
  "robots.txt",
  "scripts/stage-pages.mjs",
  "sitemap.xml",
].sort();
export const publicMetadataEvidencePaths = [
  "docs/public-metadata-source-authorization.json",
  "scripts/multieditor-public-metadata-source.mjs",
  "scripts/multieditor-publication-source.mjs",
  "scripts/multieditor-publication-source.test.mjs",
].sort();
export const trustedPublicMetadataLineage = Object.freeze({
  product: "AdigunMultiEditor",
  repository: "HephzibahBehulahHQ/AdigunMultiEditor",
  authorization: "owner-requested-public-search-chrome-install-2026-12-30",
  scope: "public-homepage-search-and-chrome-pwa",
  ownerInstruction: "finish all",
  baseCommit: "3e2c9e4bd7a61b2754ed1413e1b323c6e8a8ccec",
  sourceHead: "a377cbe844a6bf853863705d9902afd638fba673",
  sourceFiles: publicMetadataSourceFiles,
});
const same = (left, right) => JSON.stringify([...left].sort()) === JSON.stringify([...right].sort());
const git = (root, args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 8 * 1024 * 1024 }).trim();

export function inspectPublicMetadataSource(root, record, { lineage = trustedPublicMetadataLineage } = {}) {
  const errors = [];
  let pending = [];
  try {
    if (record?.schemaVersion !== 1 || record.kind !== "adigunmultieditor-public-metadata-source-2026-12-30") errors.push("Wrong public metadata record kind");
    for (const key of ["product", "repository", "authorization", "scope", "ownerInstruction", "baseCommit", "sourceHead"]) {
      if (record?.[key] !== lineage[key]) errors.push("Public metadata lineage mismatch: " + key);
    }
    if (!Array.isArray(record?.sourceFiles) || !same(record.sourceFiles, lineage.sourceFiles)) errors.push("Public metadata file list changed");
    const expected = [...new Set([...lineage.sourceFiles, ...publicMetadataEvidencePaths])].sort();
    if (!Array.isArray(record?.changedPaths) || !same(record.changedPaths, expected)) errors.push("Public metadata change list changed");
    const actual = git(root, ["diff", "--name-only", "--no-renames", lineage.baseCommit, "HEAD"]).split("\n").filter(Boolean).sort();
    if (!same(actual, record?.changedPaths ?? [])) errors.push("Actual changes differ from the exact public metadata scope");
    const blobs = record?.sourceBlobs ?? {};
    if (!same(Object.keys(blobs), lineage.sourceFiles)) errors.push("Public metadata blob inventory changed");
    for (const path of lineage.sourceFiles) {
      if (!/^[a-f0-9]{40}$/.test(blobs[path] ?? "")) errors.push("Invalid pinned public metadata blob: " + path);
      else if (git(root, ["rev-parse", "HEAD:" + path]) !== blobs[path]) errors.push("Reviewed public metadata changed: " + path);
    }
    if (record?.canonicalReleaseGatePassed !== false || record?.liveAccountTested !== false || record?.twoUserPrivacyTested !== false || record?.allOriginalRequiredCIStillRequired !== true) {
      errors.push("Metadata scope must keep account and canonical claims unverified");
    }
    const gate = JSON.parse(readFileSync(resolve(root, "development/release-gate.json"), "utf8"));
    const result = inspectReleaseGate(gate, { root });
    pending = [...result.pending].sort();
    if (result.errors.length || result.releaseAllowed || !same(pending, [...requiredGates].sort()) || !same(record?.pendingCanonicalGates ?? [], pending)) {
      errors.push("Canonical product gates must remain pending and unchanged");
    }
  } catch (error) {
    errors.push(error.message);
  }
  return {
    product: lineage.product,
    scopedPublicMetadataAllowed: errors.length === 0,
    canonicalReleaseGatePassed: false,
    liveAccountTested: false,
    twoUserPrivacyTested: false,
    pendingCanonicalGates: pending,
    errors,
    limit: "Only pinned public search and Chrome install metadata is authorized; native, account, privacy and backend gates remain unverified and all original CI stays required.",
  };
}
