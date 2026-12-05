# Contributing

Thanks for your interest in Design System. The project is source-available under the [PolyForm Noncommercial License 1.0.0](LICENSE), and the owner
also offers a separate commercial license. To keep that possible, every contribution comes under the [Contributor License Agreement](CLA.md).

## How to contribute

1. Branch from `main`. One branch carries one feature.
2. Keep to the rules of this repo: tokens live in `src/tokens/*.ts` (`src/styles/tokens.css` is generated, don't edit it), components
   take their styles from tokens, and new props are optional so existing usage doesn't change.
3. If you change a shared component or token, say so in the pull request. Apps such as simple-blog depend on a tagged version and bump it.
4. Make sure the checks pass:
   * `npm run typecheck`
   * `npm run build`
   * `npm run build-storybook`, and look at your change in `npm run storybook`
5. Open a pull request against `main` and fill in the template.

## Contributor License Agreement

Every pull request needs your agreement to [CLA.md](CLA.md). You keep your copyright; the agreement gives the owner
the right to use and relicense your contribution, including under commercial licenses.
You record your agreement by ticking the checkbox in the pull request template. A pull request without it will not be merged.
