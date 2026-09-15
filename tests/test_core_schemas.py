"""Structural validation only: no authority, graph, or transition inference."""
import json
from pathlib import Path
import unittest

from jsonschema import Draft202012Validator, FormatChecker
from referencing import Registry, Resource

ROOT = Path(__file__).resolve().parents[1]
SCHEMAS = {p.stem.removesuffix('.schema'): json.loads(p.read_text())
           for p in (ROOT / 'schemas').glob('*.schema.json')}
REGISTRY = Registry().with_resources(
    (schema['$id'], Resource.from_contents(schema)) for schema in SCHEMAS.values()
)
MANIFEST = json.loads((ROOT / 'tests/fixtures.json').read_text())


class CoreSchemas(unittest.TestCase):
    def test_schemas_are_valid(self):
        for name, schema in SCHEMAS.items():
            with self.subTest(schema=name):
                Draft202012Validator.check_schema(schema)

    def test_manifest_is_complete(self):
        listed = [case['file'] for case in MANIFEST]
        actual = {str(p.relative_to(ROOT)) for p in
                  (ROOT / 'examples/fixtures').rglob('*.json')}
        self.assertEqual(len(listed), len(set(listed)))
        self.assertEqual(set(listed), actual)
        for name in ('object', 'relation', 'actor', 'role'):
            self.assertEqual({case['valid'] for case in MANIFEST
                              if case['schema'] == name}, {True, False})


def fixture_test(case):
    def test(self):
        validator = Draft202012Validator(
            SCHEMAS[case['schema']], registry=REGISTRY,
            format_checker=FormatChecker(formats=['date-time']))
        errors = list(validator.iter_errors(json.loads((ROOT / case['file']).read_text())))
        if case['valid']:
            self.assertEqual(errors, [], '\n'.join(e.message for e in errors))
        else:
            self.assertTrue(errors, 'Invalid fixture unexpectedly accepted')
            self.assertTrue(any(e.validator == case['keyword'] and
                                list(e.absolute_path) == case['path'] for e in errors),
                            '\n'.join(e.message for e in errors))
    return test


for case in MANIFEST:
    name = case['file'].removesuffix('.json').replace('/', '_').replace('-', '_')
    setattr(CoreSchemas, 'test_' + name, fixture_test(case))

if __name__ == '__main__':
    unittest.main()
