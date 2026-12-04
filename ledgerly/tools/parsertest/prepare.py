# Copies the app's offline parser + debt parser into a tiny JVM project so the sentence tests can run without Android.
import os, shutil
L = 'ledgerly/app/src/main/java/com/rakib/ledgerly'
T = 'ledgerly/tools/parsertest'
src = os.path.join(T, 'src/main/kotlin'); os.makedirs(src, exist_ok=True)
s = open(f'{L}/Parser.kt').read()
open(f'{src}/Parser.kt', 'w').write(s[:s.index('/** What a spoken/typed currency means')])
d = open(f'{L}/Smart.kt').read()
a = d.index('object DebtParser'); b = d.index('    /** Saves it (amount in the display currency)')
open(f'{src}/Debt.kt', 'w').write('package com.rakib.ledgerly\n' + d[a:b] + '}\n')
shutil.copy(f'{L}/Mfs.kt', f'{src}/Mfs.kt')
for f in ('Stub.kt', 'Test.kt', 'MfsTest.kt'): shutil.copy(f'{T}/{f}', f'{src}/{f}')
