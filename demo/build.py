"""Generate the guided demo's projections using the existing local reference."""
import copy
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from reference.agreement_loop import project


def scenarios():
    original = json.loads((ROOT / 'examples/recurring-meeting/graph.json').read_text())
    result = {}
    for name, level in [('candidate', 0), ('corrected', 1), ('reviewed', 2),
                        ('adopted', 3), ('proposed', 4), ('replaced', 5), ('challenged', 6)]:
        graph = copy.deepcopy(original)
        removed = set()
        if level < 1:
            removed.add('commitment_2')
        if level < 4:
            removed.update(('commitment_3', 'claim_1', 'evidence_1'))
        graph['objects'] = [o for o in graph['objects'] if o['id'] not in removed]
        graph['relations'] = [r for r in graph['relations'] if not {r['source'], r['target']} & removed]
        graph['reviews'] = graph['reviews'] if level >= 2 else []
        graph['decisions'] = graph['decisions'][:2 if level >= 5 else 1 if level >= 3 else 0]
        graph['challenges'] = graph['challenges'] if level >= 6 else []
        result[name] = {'projection': project(graph), 'graph': graph}
    invalid = copy.deepcopy(result['reviewed']['graph'])
    invalid['decisions'] = [copy.deepcopy(original['decisions'][0])]
    invalid['decisions'][0].update(actor='maya', role='editor')
    try:
        project(invalid)
    except ValueError as error:
        result['unauthorized'] = {'error': str(error)}
    else:
        raise AssertionError('Editor adoption unexpectedly accepted')
    return result


if __name__ == '__main__':
    payload = json.dumps(scenarios(), ensure_ascii=False, indent=2)
    (ROOT / 'demo/data.js').write_text('window.DEMO_DATA = ' + payload + ';\n')
