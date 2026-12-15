"""Run a deterministic preview benchmark. Emits Markdown on standard output."""
from pathlib import Path
import sys,time,statistics
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'controllers/hearth'))
from brain import Brain,CONFIG
print('| Scenario | Simulated s | Travel m | Jobs | Plans | Mean step ms | p95 ms | Max ms |')
print('|---|---:|---:|---:|---:|---:|---:|---:|')
for name in CONFIG['scenarios']:
    times=[]
    b=Brain(name)
    for i in range(5000):
        start=time.perf_counter_ns()
        b.preview()
        times.append((time.perf_counter_ns()-start)/1e6)
        if not b.events and not b.jobs and (not b.human.auto or b.t>=145): break
    if b.events or b.jobs: raise RuntimeError('Timeout in '+name)
    print(f'| {name} | {b.t:.2f} | {b.travel:.2f} | {b.completed} | {b.plans} | '
          f'{statistics.mean(times):.3f} | {statistics.quantiles(times,n=100)[94]:.3f} | {max(times):.3f} |')
