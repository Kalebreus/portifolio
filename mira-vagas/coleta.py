import json, urllib.request, pathlib
from datetime import datetime, timezone
dest = pathlib.Path(__file__).with_name('vagas.json')
boards = dict(stone='Stone', gympass='Wellhub', vtex='VTEX', wildlifestudios='Wildlife Studios')
jobs = {}
for key, company in boards.items():
    with urllib.request.urlopen(f'https://boards-api.greenhouse.io/v1/boards/{key}/jobs', timeout=30) as response:
        for j in json.load(response)['jobs']:
            url = j['absolute_url']
            if url.startswith('https://'):
                jobs[url] = dict(company=company,title=j['title'],place=j['location']['name'],url=url,date=j.get('first_published') or j['updated_at'])
if not jobs:
    raise ValueError('Sem resultados')
print(len(jobs),'vagas únicas')
dest.write_text(json.dumps(dict(time=datetime.now(timezone.utc).isoformat(),jobs=list(jobs.values())),ensure_ascii=False,indent=2))
