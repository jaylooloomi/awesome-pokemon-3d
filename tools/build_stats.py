"""Refresh radar data from PokéAPI CSVs. Run from the repository root."""
import csv
import io
import json
import urllib.request
from pathlib import Path
from collections import defaultdict

DATA = Path('web/data')
SOURCE = 'https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv/'


def rows(name):
    with urllib.request.urlopen(SOURCE + name + '.csv', timeout=30) as response:
        return list(csv.DictReader(io.StringIO(response.read().decode('utf8'))))


def variant(group, stem, species):
    special = {
        '386-1': 'attack', '386-2': 'defense', '386-3': 'speed',
        '718_1': '10', '718_2': '50', '718_3': 'complete',
        '875': 'noice', '999': 'roaming', 'Black_Kyurem': 'black',
        'White_Kyurem': 'white', 'Ice_Rider': 'ice', 'Shadow_Rider': 'shadow',
        '658': 'ash', '890': 'eternamax',
    }
    if group in ('multiform', 'multiShinyForm', 'unique', 'fusion', 'fusionShiny'):
        if stem.startswith(('Koraidon_', 'Miraidon_')):
            return ''
        return special.get(stem)
    if (group, species) in [('hisuian', 903), ('gmax', 870)]:
        return ''
    if group == 'galar' and species == 555:
        return 'galar-standard'
    if group == 'y' and species == 9:
        return 'mega'
    return {'x': 'mega-x', 'y': 'mega-y', 'megaShiny': 'mega', 'alolan': 'alola',
            'hisuian': 'hisui', 'gmax': '', 'shiny': '', 'regular': ''}.get(group, group)


def build():
    values, types = defaultdict(dict), defaultdict(dict)
    for row in rows('pokemon_stats'):
        values[row['pokemon_id']][int(row['stat_id'])] = int(row['base_stat'])
    for row in rows('pokemon_types'):
        types[row['pokemon_id']][int(row['slot'])] = int(row['type_id'])
    stats, lookup = {}, {}
    for row in rows('pokemon'):
        key, name = row['id'], row['identifier']
        if key not in values:
            continue
        lookup[int(row['species_id']), name.partition('-')[2]] = key
        stats[key] = [[values[key][i] for i in range(1, 7)], list(types[key].values())]
    result = {str(i): stats[str(i)] for i in range(1, 1026)}
    paths = set(json.loads((DATA / 'availability.json').read_text('utf8'))['paths'])
    for entry in json.loads((DATA / 'dex.json').read_text('utf8'))['pokemon']:
        for form in entry['forms']:
            path = (form.get('model') or '').split('/main/')[-1]
            if path not in paths:
                continue
            group, stem = path.split('/')[-2], Path(path).stem
            species = 110 if path.endswith('/galar/109.glb') else entry['id']
            suffix = variant(group, stem, species)
            if suffix is None or (species == 718 and not suffix):
                result[path] = None
            elif suffix:
                result[path] = stats[lookup[species, suffix]]
            elif group not in ("regular", "shiny", "gmax"):
                result[path] = stats[str(species)]
    assert max(max(v[0]) for v in result.values() if v) <= 255
    assert result['models/opt/x/6.glb'][0] == [78, 130, 111, 130, 85, 100]
    assert result['models/opt/hisuian/157.glb'][0] == [73, 84, 78, 119, 85, 95]
    (DATA / 'stats.json').write_text(json.dumps(result, separators=(',', ':')), 'utf8')


if __name__ == '__main__':
    build()
