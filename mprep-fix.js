/* Mprep Leadership / Aerospace library fix
   Place this file beside index.html and include it after the main script:
   <script src="mprep-fix.js"></script>
*/
(async function () {
  async function loadLibrary() {
    const leadership = ACTIVE_TRACK === 'leadership';
    const files = leadership
      ? ['lbook.json', 'lbook-audio.json']
      : ['book.json'];

    let items = [];

    for (const file of files) {
      try {
        const response = await fetch(file, { cache: 'no-store' });
        if (!response.ok) continue;

        const data = await response.json();
        const entries = Array.isArray(data)
          ? data
          : Array.isArray(data.items)
            ? data.items
            : [];

        items.push(...entries);
      } catch (error) {
        console.error('Mprep: could not load ' + file, error);
      }
    }

    bookRemote = items;
    const saved = lsGet('mp-book', null);
    hasLocalBook = Array.isArray(saved);
    book = hasLocalBook ? saved : items.slice();

    if (typeof drawBook === 'function') drawBook();
  }

  if (typeof loadTrackDeck !== 'function') {
    console.error('Mprep: loadTrackDeck was not found. Check that this script is included after index.html main script.');
    return;
  }

  const originalLoadTrackDeck = loadTrackDeck;

  loadTrackDeck = async function (track) {
    await originalLoadTrackDeck(track);
    await loadLibrary();
  };

  await loadLibrary();
})();
