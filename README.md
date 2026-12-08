# digidockage website

Source files for the digidockage organization website, published with GitHub Pages at <https://digidockage.github.io/>.

## Publish

1. Create the public repository `digidockage.github.io` in the `digidockage` organization.
2. Upload the contents of this folder to the repository root (the `index.html` file must be at the root).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.

The site is static HTML, CSS and JavaScript. The repository list is read from the public GitHub API at runtime. The `.nojekyll` file disables Jekyll processing for the static source files.

## Brand assets

The logo and icon files in `assets/brand/` are copied from <https://github.com/digidockage/brand-assets> without modification. They remain subject to the brand repository's `LICENSE.md`; they are not covered by an open-source licence for website code.

The website uses Space Grotesk from Google Fonts. No font files are redistributed in this repository.
