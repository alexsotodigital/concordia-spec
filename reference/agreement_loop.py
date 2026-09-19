"""Offline projection for a single explicit synthetic policy, not an authority service."""
import json
from datetime import datetime
from pathlib import Path


def timestamp(value):
    parsed = datetime.fromisoformat(value.replace('Z', '+00:00'))
    if parsed.tzinfo is None:
        raise ValueError('A timezone is required')
    return parsed


def project(graph):
    objects = {item['id']: item for item in graph['objects']}
    relations = {item['id']: item for item in graph['relations']}
    sources = {item['id'] for item in graph['sources']}
    if len(objects) != len(graph['objects']) or len(relations) != len(graph['relations']):
        raise ValueError('Duplicate record identifier')
    if set(objects) & set(relations):
        raise ValueError('Object and relation identifiers must be distinct')
    for record in graph['objects'] + graph['relations']:
        if record['created_by'] not in objects or objects[record['created_by']]['type'] != 'actor':
            raise ValueError('Missing creator actor')
        if record['provenance']['source_ref'] not in sources:
            raise ValueError('Missing source')
    for relation in relations.values():
        if relation['source'] not in objects or relation['target'] not in objects:
            raise ValueError('Missing endpoint')
        if relation['type'] == 'occupies' and (
            objects[relation['source']]['type'] != 'actor' or
            objects[relation['target']]['type'] != 'role'
        ):
            raise ValueError('Invalid occupancy endpoints')
    policy = graph['policy']
    if policy['source_ref'] not in sources:
        raise ValueError('Missing policy source')
    if policy['challenge_effect'] != 'mark_contested_keep_effect':
        raise ValueError('Unsupported local challenge policy')
    start, end = timestamp(policy['valid_from']), timestamp(policy['valid_until'])
    if start >= end:
        raise ValueError('Invalid policy interval')
    current, adopted, accepted = set(), set(), []
    # Input is an explicitly ordered process log. No ordering is inferred from
    # object timestamps, version numbers, statuses, or new replacement edges.
    for decision in graph['decisions']:
        if decision['outcome'] != 'approved':
            continue
        instant = timestamp(decision['at'])
        if not (start <= instant < end):
            raise ValueError('Authority outside policy period')
        for key in ('scope', 'action'):
            if decision[key] != policy[key]:
                raise ValueError('Authority outside policy scope/action')
        if decision['policy_ref'] != policy['id'] or decision['source_ref'] not in sources:
            raise ValueError('Missing decision basis')
        if decision['role'] != policy['authorizer_role']:
            raise ValueError('Wrong authorizing role')
        matching = []
        for validity in graph['occupancy_validity']:
            edge = relations.get(validity['relation_id'])
            if edge and edge['type'] == 'occupies' and edge['source'] == decision['actor'] and edge['target'] == decision['role']:
                if timestamp(validity['valid_from']) <= instant < timestamp(validity['valid_until']):
                    matching.append(edge['id'])
        if not matching:
            raise ValueError('No valid role occupancy')
        target = decision['target']
        if target not in objects or objects[target]['type'] != 'commitment':
            raise ValueError('Invalid commitment target')
        previous = decision['previous']
        if previous is not None:
            edge = relations.get(decision['change_relation'])
            if not edge or (edge['type'], edge['source'], edge['target']) != ('supersedes', target, previous):
                raise ValueError('Missing replacement relation')
            if previous not in current:
                raise ValueError('Conflicting replacement requires review')
            current.remove(previous)
        current.add(target)
        adopted.add(target)
        accepted.append(decision['id'])
    contested = set()
    for challenge in graph['challenges']:
        if challenge['target'] not in objects or challenge['source_ref'] not in sources:
            raise ValueError('Invalid challenge reference')
        if challenge['target'] in current:
            contested.add(challenge['target'])
    pending = {key for key, value in objects.items() if value['type'] == 'commitment'} - adopted
    return {'current': sorted(current), 'pending': sorted(pending),
            'contested': sorted(contested), 'accepted_decisions': accepted,
            'executed': []}


if __name__ == '__main__':
    path = Path(__file__).resolve().parents[1] / 'examples/recurring-meeting/graph.json'
    print(json.dumps(project(json.loads(path.read_text())), indent=2))
