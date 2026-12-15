# SaveAsPNG

SaveAsPNG is a Firefox extension that converts images to PNG from the image context menu.

[Install SaveAsPNG from Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/saveaspng/)

## Usage

Right-click an image and choose **Save as PNG**.

## Development

The Firefox extension lives in [`src/`](src/). To load it temporarily in Firefox, see [Mozilla's temporary installation guide](https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/).

1. Open `about:debugging` in Firefox and select **This Firefox**.
2. Click **Load Temporary Add-on** and select `src/manifest.json`.
3. After editing the extension, click **Reload** on its entry in `about:debugging`.

With `web-ext` installed, run this command from the repository root to build a ZIP. [Mozilla's `web-ext build` reference](https://extensionworkshop.com/documentation/develop/web-ext-command-reference/#web-ext-build)

```sh
web-ext build --source-dir src
```

## GitHub releases

Pushing a tag that matches the version in `src/manifest.json`, such as `v1.1`, creates a GitHub release with a ZIP of the extension and the notes from the matching changelog entry.

## Changelog and license

- [Changelog](CHANGELOG.md)
- [MIT License](LICENSE)
