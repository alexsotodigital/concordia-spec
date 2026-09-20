import copy
import json
import unittest
from demo.build import ROOT, scenarios
from reference.agreement_loop import project
from test_core_schemas import SCHEMAS, REGISTRY
from jsonschema import Draft202012Validator, FormatChecker


class Demo(unittest.TestCase):
    def setUp(self):
        self.data = scenarios()

    def test_generated_asset_matches_reference(self):
        asset = 'window.DEMO_DATA = ' + json.dumps(self.data, ensure_ascii=False, indent=2) + ';\n'
        self.assertEqual((ROOT / 'demo/data.js').read_text(), asset)

    def test_final_state_matches_existing_example(self):
        expected = json.loads((ROOT / 'examples/recurring-meeting/expected-state.json').read_text())
        self.assertEqual(self.data['challenged']['projection'], expected)

    def test_review_and_silence_do_not_adopt(self):
        for name in ('candidate', 'corrected', 'reviewed'):
            self.assertEqual(self.data[name]['projection']['current'], [])
        graph = copy.deepcopy(self.data['corrected']['graph'])
        self.assertEqual(graph['reviews'], [])
        self.assertEqual(project(graph), self.data['corrected']['projection'])
        self.assertEqual(len(self.data['reviewed']['graph']['reviews']), 1)

    def test_proposal_preserves_current_until_adoption(self):
        self.assertEqual(self.data['proposed']['projection']['current'], ['commitment_2'])
        self.assertEqual(self.data['replaced']['projection']['current'], ['commitment_3'])
        self.assertIn('commitment_2', [o['id'] for o in self.data['replaced']['graph']['objects']])

    def test_wrong_role_rejected(self):
        self.assertEqual(self.data['unauthorized']['error'], 'Wrong authorizing role')

    def test_each_stage_conforms_to_core(self):
        for stage in self.data.values():
            if 'graph' not in stage:
                continue
            for record in stage['graph']['objects'] + stage['graph']['relations']:
                kind = 'relation' if 'source' in record else record['type']
                if kind not in ('actor', 'role', 'relation'):
                    kind = 'object'
                Draft202012Validator(SCHEMAS[kind], registry=REGISTRY,
                                     format_checker=FormatChecker()).validate(record)
