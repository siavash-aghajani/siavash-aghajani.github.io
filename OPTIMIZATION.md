# Website optimization

- Existing Jekyll layouts, permalink pattern, posts and original assets retained.
- Homepage uses CSS, no JavaScript libraries. Blog uses a local deferred native JS file; search index fetched on first query.
- 37 article images migrated to native lazy loading with intrinsic dimensions; corrected malformed local URLs.
- Decorative graphics use smaller lossless WebP variants; originals retained.
- Improved responsive typography, navigation, image preview, keyboard focus and reduced motion.
- Fixed invalid nested document markup in page/post/album/resume, HTTPS canonical URL and Gemfile for GitHub Pages. Resume PDF library loads on demand; resume still uses external icon/font CSS.
- Album retains two photos and captions; hover-only captions replaced by readable cards.
- Old vendor assets retained for compatibility, but no longer loaded by main layouts.
- No live Lighthouse measurement or GitHub deployment performed. Jekyll build requires github-pages gem.

## Preview
`bundle install` then `bundle exec jekyll serve`

## Deployment
Back up existing branch, copy ZIP contents into repository root, and check GitHub Pages build and site before merging.

Unresolved local image paths: none
