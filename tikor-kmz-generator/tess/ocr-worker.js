// Wrapper worker: serves the language model from a text file beside the page,
// then loads the stock Tesseract.js worker.
(function () {
  var nativeFetch = self.fetch.bind(self);
  self.fetch = function (url, opts) {
    var u = String(url);
    if (/eng\.traineddata(\.gz)?$/.test(u)) {
      var txtUrl = u.replace(/eng\.traineddata(\.gz)?$/, 'eng-traineddata.b64.txt');
      return nativeFetch(txtUrl).then(function (r) {
        if (!r.ok) throw new Error('Model OCR tidak bisa dimuat (' + r.status + ')');
        return r.text();
      }).then(function (t) {
        var bin = atob(t.trim());
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new Response(bytes);
      });
    }
    return nativeFetch(url, opts);
  };
  importScripts('worker.min.js');
})();
