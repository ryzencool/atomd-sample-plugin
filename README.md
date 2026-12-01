# atomd sample plugin: Word Count

A minimal [atomd](https://dinox.info/guides/atomd-plugins) plugin. It shows
the words, characters and reading time of the open note in the right sidebar.

Use it as the starting point for your own plugin:

1. Copy this folder into a new GitHub repository.
2. Pick an id (`a-z`, `0-9`, `-`) and set it in `manifest.json` (`id`) and
   `nsh.json` (`id`: `dev.atomd.plugin.<id>`). Change `name`, `author`,
   `description` and `repo`.
3. Develop: `nsh check .`, then build into your vault's plugin folder and
   turn on **Settings → Plugins → Developer mode**:

   ```sh
   DEST="/path/to/your/vault/.atomd/plugins/word-count"
   nsh build . -o "$DEST" && cp manifest.json "$DEST/"
   ```

   A vault's `.atomd/plugins/` works on every platform and only for that
   vault. atomd's data folder (`plugins/` in it; on macOS
   `~/Library/Application Support/atomd/plugins/`) works for every vault;
   community installs go there.

   Set `minAtomdVersion` in `manifest.json` to the atomd version that added
   the newest API you call (see the version table in the
   [Host API](https://dinox.info/guides/atomd-plugins/host-api) page).
   This sample only uses 1.0.0 APIs; `atomd.ts` also wraps newer ones.

4. Publish: follow
   [Publish your plugin](https://dinox.info/guides/atomd-plugins/publish).
   `.github/workflows/release.yml` signs and releases every tag.

| File | What |
| --- | --- |
| `manifest.json` | What atomd knows without running the plugin: id, version, sidebar, commands |
| `nsh.json` | NSH app: id, version, build number, capabilities |
| `App.tsx` | The plugin |
| `atomd.ts` | Typed helpers for atomd's host API (copy it as is) |
