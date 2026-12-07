"""Refresh reviewed publication evidence from clean sibling source checkouts.

Python 3.11+, authenticated gh, and network access are required. No Python dependencies.
"""
import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import subprocess
import tomllib
import urllib.error
import urllib.request

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--sources-root', type=Path, default=Path('..'))
args = parser.parse_args()
snapshot = {'checkedAt': datetime.now(timezone.utc).date().isoformat(), 'revisions': {}, 'crates': []}

for project in ('manch', 'katha', 'kathputli'):
    root = (args.sources_root / project).resolve()
    if subprocess.check_output(['git', '-C', str(root), 'status', '--porcelain'], text=True).strip():
        raise SystemExit(f'{project}: source checkout must be clean')
    revision = subprocess.check_output(['git', '-C', str(root), 'rev-parse', 'HEAD'], text=True).strip()
    remote_revision = subprocess.check_output(['gh', 'api', f'repos/manchhq/{project}/commits/main', '--jq', '.sha'], text=True).strip()
    if revision != remote_revision:
        raise SystemExit(f'{project}: checkout must match upstream main ({remote_revision})')
    snapshot['revisions'][project] = revision
    workspace = tomllib.loads((root / 'Cargo.toml').read_text())
    for member in workspace['workspace']['members']:
        manifest_path = root / member / 'Cargo.toml'
        package = tomllib.loads(manifest_path.read_text())['package']
        name = package['name']
        entry = {
            'project': project, 'name': name,
            'path': str(manifest_path.relative_to(root)),
            'description': package.get('description') or 'Optional Tauri desktop consumer of the Manch runtime.',
            'status': 'unreleased',
        }
        request = urllib.request.Request(f'https://crates.io/api/v1/crates/{name}', headers={
            'User-Agent': 'manch-website-audit (https://github.com/manchhq/manchhq.github.io)',
        })
        try:
            with urllib.request.urlopen(request, timeout=30) as response:
                data = json.load(response)
        except urllib.error.HTTPError as error:
            if error.code != 404:
                raise
        else:
            crate = data['crate']
            repository = (crate.get('repository') or '').removesuffix('.git').rstrip('/')
            if repository != f'https://github.com/manchhq/{project}':
                raise SystemExit(f'{name}: unexpected publisher repository {repository!r}; review manually')
            versions = [version for version in data['versions'] if not version['yanked'] and '-' not in version['num']]
            if not versions:
                raise SystemExit(f'{name}: no non-yanked stable release; review manually')
            version = max(versions, key=lambda item: tuple(map(int, item['num'].split('.'))))['num']
            docs = urllib.request.Request(f'https://docs.rs/{name}/{version}/', headers={'User-Agent': 'manch-website-audit'})
            with urllib.request.urlopen(docs, timeout=30) as response:
                if response.status != 200:
                    raise SystemExit(f'{name}: documentation unavailable')
            entry.update(status='published', version=version, repository=repository, docsVerified=True)
        snapshot['crates'].append(entry)

destination = Path(__file__).resolve().parents[1] / 'src/data/catalog.json'
destination.parent.mkdir(parents=True, exist_ok=True)
# Write only after every source and registry check succeeded.
destination.write_text(json.dumps(snapshot, indent=2, ensure_ascii=False) + '\n')
print(f'Wrote {len(snapshot["crates"])} packages to {destination}')
