import copy
import json
from pathlib import Path
import unittest

from reference.agreement_loop import project
from test_core_schemas import SCHEMAS, REGISTRY
from jsonschema import Draft202012Validator, FormatChecker

ROOT = Path(__file__).resolve().parents[1]
EXAMPLE = ROOT / 'examples/recurring-meeting'


class AgreementLoop(unittest.TestCase):
    def setUp(self):
        self.graph = json.loads((EXAMPLE / 'graph.json').read_text())

    def test_records_conform_to_core(self):
        for record in self.graph['objects'] + self.graph['relations']:
            kind = 'relation' if 'source' in record else record['type']
            if kind not in ('actor', 'role', 'relation'):
                kind = 'object'
            with self.subTest(record=record['id']):
                Draft202012Validator(SCHEMAS[kind], registry=REGISTRY,
                                     format_checker=FormatChecker()).validate(record)

    def test_expected_projection_and_history_preserved(self):
        before = copy.deepcopy(self.graph)
        self.assertEqual(project(self.graph), json.loads((EXAMPLE / 'expected-state.json').read_text()))
        self.assertEqual(self.graph, before)

    def test_review_and_status_do_not_authorize(self):
        self.graph['decisions'] = []
        for record in self.graph['objects']:
            record['status'] = 'active'
        self.assertEqual(project(self.graph)['current'], [])

    def test_proposed_replacement_keeps_previous_current(self):
        self.graph['decisions'] = self.graph['decisions'][:1]
        self.assertEqual(project(self.graph)['current'], ['commitment_2'])

    def test_denial_does_not_replace(self):
        self.graph['decisions'][1]['outcome'] = 'denied'
        self.assertEqual(project(self.graph)['current'], ['commitment_2'])

    def test_out_of_scope_rejected(self):
        self.graph['decisions'][1]['scope'] = 'other_project'
        with self.assertRaisesRegex(ValueError, 'scope/action'):
            project(self.graph)

    def test_expired_occupancy_rejected(self):
        self.graph['occupancy_validity'][0]['valid_until'] = '2026-09-16T13:00:00Z'
        with self.assertRaisesRegex(ValueError, 'occupancy'):
            project(self.graph)

    def test_missing_source_rejected(self):
        self.graph['sources'] = self.graph['sources'][1:]
        with self.assertRaisesRegex(ValueError, 'policy source'):
            project(self.graph)

    def test_competing_replacement_requires_review(self):
        self.graph['decisions'].append(copy.deepcopy(self.graph['decisions'][1]))
        with self.assertRaisesRegex(ValueError, 'Conflicting replacement'):
            project(self.graph)

    def test_challenge_writes_back_without_erasing_current(self):
        self.assertEqual(project(self.graph)['contested'], ['commitment_3'])
        self.graph['challenges'] = []
        self.assertEqual(project(self.graph)['contested'], [])
        self.assertEqual(project(self.graph)['current'], ['commitment_3'])

    def test_evidence_does_not_establish_execution(self):
        self.assertEqual(project(self.graph)['executed'], [])

    def test_silence_does_not_create_review_or_authorization(self):
        self.graph['reviews'] = []
        self.graph['decisions'] = []
        self.assertEqual(project(self.graph)['current'], [])

    def test_actor_cannot_substitute_for_role(self):
        self.graph['relations'][1]['target'] = 'lee'
        with self.assertRaisesRegex(ValueError, 'occupancy endpoints'):
            project(self.graph)
