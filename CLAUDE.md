# Shravi Life in Abroad — shravilifeinabroad.in

Static travel-vlog site (plain HTML/CSS/JS) for the Shravi Life in Abroad
YouTube channel. `index.html` holds the page, its styles and its scripts
inline; `data.js` holds the series data and shared helpers.

## Working preferences

- Deploy by copying files to Hostinger by hand; pushing to git publishes nothing.
- Treat comhub.in as staging and shravilifeinabroad.in as production; check staging first when something looks broken.
- Prepare and commit the changes, then tell Ravi they are ready — he uploads and publishes himself.
- Upload index.html and data.js together; index.html calls helpers defined in data.js.
