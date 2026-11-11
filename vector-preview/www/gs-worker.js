// Converts PostScript / EPS / legacy Illustrator files to PDF with Ghostscript (WebAssembly).
// A fresh worker is used per file, so the module only ever runs once.
importScripts('vendor/gs/gs.js');

self.onmessage = async (e) => {
  const log = [];
  try {
    const mod = await Module({
      locateFile: (f) => 'vendor/gs/' + f,
      print: (s) => log.push(s),
      printErr: (s) => log.push(s),
    });
    mod.FS.writeFile('/in.ps', new Uint8Array(e.data.bytes));
    const args = [
      '-dNOPAUSE', '-dBATCH', '-dSAFER', '-dQUIET',
      '-sDEVICE=pdfwrite', '-dEPSCrop', '-dCompatibilityLevel=1.7', '-dAutoRotatePages=/None',
      '-dAutoFilterColorImages=false', '-dColorImageFilter=/FlateEncode',
      '-dAutoFilterGrayImages=false', '-dGrayImageFilter=/FlateEncode',
      '-dDownsampleColorImages=false', '-dDownsampleGrayImages=false', '-dDownsampleMonoImages=false',
      '-sOutputFile=/out.pdf', '/in.ps',
    ];
    let code = 0;
    try { code = await mod.callMain(args); } catch (err) {
      if (err && typeof err.status === 'number') code = err.status; else throw err;
    }
    let pdf = null;
    try { pdf = mod.FS.readFile('/out.pdf'); } catch (_) {}
    if (!pdf || pdf.length < 100) throw new Error('Ghostscript exit ' + code + '\n' + log.slice(-6).join('\n'));
    self.postMessage({ ok: true, pdf: pdf.buffer }, [pdf.buffer]);
  } catch (err) {
    self.postMessage({ ok: false, error: String((err && err.message) || err) });
  }
};
