import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const python = (code, ...args) =>
  JSON.parse(execFileSync("python3", ["-B", "-c", code, ...args], { cwd: root, encoding: "utf8" }));

test("each downloadable skill matches its published source files", () => {
  const code = `
import json, sys, zipfile
from pathlib import Path
name = sys.argv[1]
source = Path("public/examples") / name
wanted = {p.relative_to(source).as_posix(): p.read_bytes() for p in source.rglob("*") if p.is_file() and "__pycache__" not in p.parts and p.name != ".DS_Store"}
with zipfile.ZipFile(f"public/downloads/{name}.zip") as archive:
    packed = {i.filename.split("/", 1)[1]: archive.read(i) for i in archive.infolist() if not i.is_dir()}
print(json.dumps(sorted(k for k in wanted.keys() | packed.keys() if wanted.get(k) != packed.get(k))))
`;
  for (const name of ["skillspector-review-v2", "vercel-skills-sh-security-check"]) {
    assert.deepEqual(python(code, name), [], `${name}.zip is out of date; rebuild it from public/examples/${name}`);
  }
});

test("the skills.sh helper reads today's report wording and never guesses a count", () => {
  const code = `
import json, sys
sys.path.insert(0, "public/examples/vercel-skills-sh-security-check/scripts")
import check_skills_sh_security as helper
snyk = helper.summarize("Snyk", "snyk", {"http_status": 200, "text": "Fail\\nAudited by Snyk on Dec 22, 2026\\nRisk Level: CRITICAL\\nIssues ( 3 )\\nE004\\nAudit Metadata\\nIssues\\n3"})
print(json.dumps({
  "snyk": [snyk["status"], snyk["risk_level"], snyk["audited_on"], snyk["finding_count"]],
  "counts": [helper.finding_count(t) for t in ("Pass\\nNo issues detected.", "Warn\\n2 alert s found:", "Warn\\n1 alert found:", "Pass\\nChecks\\nMalicious behavior", "Pass\\nRisk Level: SAFE")],
  "found": [helper.listing_found(r) for r in (
    {"http_status": 200, "text": "find-skills\\nInstallation"},
    {"http_status": 200, "text": "skills / a / b\\n404\\nnothing isn\\u2019t available in this repository."},
    {"http_status": 404},
    {"http_status": None, "error": "timed out"},
  )],
  "site": helper.SITE,
}))
`;
  assert.deepEqual(python(code), {
    snyk: ["fail", "CRITICAL", "Dec 22, 2026", 3],
    counts: [0, 2, 1, null, null],
    found: [true, false, false, null],
    site: "https://www.skills.sh",
  });
});
