EVERGREEN LANDSCAPING — PORTFOLIO DEMO
======================================

This is a fictional landscaping-company website created as a front-end portfolio project.
It is not a real company and does not accept real bookings.

FILES
-----
index.html   The page content and structure (HTML).
styles.css   Colours, layout, typography, responsive rules and animations (CSS).
script.js    Mobile navigation, gallery filters, reveal effects and demo form behavior (JavaScript).

OPEN THE WEBSITE
----------------
1. Extract the evergreen-landscaping folder if you downloaded a ZIP.
2. Open Visual Studio Code.
3. Choose File > Open Folder.
4. Select the evergreen-landscaping folder.
5. In the Explorer panel, open index.html.
6. To preview it, double-click index.html in File Explorer, or right-click it in VS Code and choose
   "Open in Default Browser" if that command is available. A free Live Server extension is optional,
   not required.

HOW THE FILES CONNECT
---------------------
The HTML <link> element loads styles.css.
The HTML <script src="script.js" defer> element loads script.js after the HTML has been parsed.
Keep all three files together in the same folder so these relative paths continue to work.

CUSTOMISE THE DESIGN
-------------------
- Edit headings, paragraphs and labels in index.html.
- Change the colour variables near the top of styles.css inside the :root selector.
- Replace the image URLs in index.html with images you have permission to use.
- Adjust the layout and mobile breakpoints in styles.css.
- Update interactions in script.js.

INTERACTIONS TO TEST
-------------------
- Use the navigation links to move between sections.
- At a narrow browser width, use the menu button to open and close navigation.
- Press Escape to close the mobile navigation menu.
- Use the project filter buttons to filter the concept gallery.
- Submit the form empty to see validation, then fill it correctly to see the demo confirmation.
- The demo form does not send a message, contact anyone or save submitted information.
- Try keyboard navigation with Tab, Shift+Tab, Enter and Space.
- Test a narrow phone viewport in Chrome using F12, then Ctrl+Shift+M.

IMAGES AND FONTS
----------------
The page loads photos from Unsplash's image CDN and fonts from Google Fonts when internet access is available.
If those services are unavailable, the page falls back to system fonts and coloured image placeholders.
Before using photos in commercial client work, verify the relevant image licence and source.

PUBLISHING
----------
This is a static front-end demo. It has no backend and the contact form is intentionally non-functional
as a real enquiry channel. GitHub Pages may be used for a personal portfolio demonstration, but do not
use it as free hosting for a paid client business. Arrange appropriate hosting for real client projects.

No paid APIs, paid libraries, backend services or build tools are required.
