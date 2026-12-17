ARINDAM E-LABS WEBSITE
======================

FILES
-----
index.html     Website homepage and learning sections
simulator.html The interactive pulley simulator

RUN LOCALLY
-----------
1. Keep index.html and simulator.html in the same folder.
2. Double-click index.html, or open it in Chrome, Edge, Firefox, or Safari.
3. The simulator runs in the embedded frame. Press Play to start.

PUBLISH ONLINE
--------------
This is a static website; it does not require a server-side database.
You can publish the two HTML files using a static hosting provider such as
GitHub Pages, Netlify, or Cloudflare Pages.

For GitHub Pages:
1. Create a repository and upload index.html and simulator.html to its root.
2. Open repository Settings > Pages.
3. Select Deploy from a branch, choose the main branch and root folder.
4. Save. GitHub Pages will provide a public website URL.

For Netlify:
1. Sign in to Netlify and choose Add new site > Deploy manually.
2. Drag the folder containing index.html and simulator.html into the deploy area.
3. Netlify will provide a public website URL.

NOTES
-----
- Keep simulator.html beside index.html; the homepage loads it by relative path.
- Browser audio may require the visitor to press Play first.
- A custom domain can be connected through the hosting provider's domain settings.
