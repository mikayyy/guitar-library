# The Music Stand

A private, offline sheet-music player for guitar (notation / tab / both, playback, page turns), installable from Chrome.

- **No music lives here.** Pieces are read from the owner's own Google Drive after they sign in (read-only access), and kept on the device for offline use.
- Renderer: [alphaTab](https://www.alphatab.net/) (MPL-2.0), Bravura font (SIL OFL, licence in `alphatab/font/`), Sonivox soundfont.
- The Google Client ID in `config.js` is a public identifier, not a secret.
