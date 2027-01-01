"""Every edge function is on the deploy list.

A function that isn't there is never deployed, and nothing says so: the app's
call to it only fails. `stripe-sync-session` and `google-cloud-tts` went
missing that way.
"""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FUNCTIONS = ROOT / "supabase" / "functions"
WORKFLOW = ROOT / ".github" / "workflows" / "deploy-functions.yml"


class EveryFunctionIsDeployed(unittest.TestCase):
    def test_the_workflow_deploys_each_function_in_the_repo(self):
        in_repo = {p.parent.name for p in FUNCTIONS.glob("*/index.ts")}
        deployed = set(re.findall(r"^\s+deploy ([\w-]+)", WORKFLOW.read_text(encoding="utf-8"), re.M))
        self.assertTrue(in_repo)
        self.assertEqual(deployed, in_repo)


if __name__ == "__main__":
    unittest.main()
