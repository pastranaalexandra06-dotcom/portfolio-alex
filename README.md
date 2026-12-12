# portfolio-alex
## Everyday updates (edit `js/data.js` only)

- **Add a project:** copy a block inside `projects`, change the values, save. Put images in `images/` and use `"images/name.webp"`. Set `featured: false` to hide one. Keep 3–6 featured.
- **Add a certification:** add an object to `certifications` (`name, issuer, date, credentialId, url, badge`). Leave unused fields as `""`.
- **Skills:** add, rename or delete groups in `skills`. Each is `{ category, items[] }`.
- **Experience / education:** add an object to `experience`. `type` can be Work, Education, Internship, Freelance or Volunteer.
- **Contact details & links:** edit `links` and `contact`. Replace the placeholder name, email and URLs in `person`.
- **Colors:** change the variables at the top of `css/styles.css`.
## Contact form

The form needs a form service. Create a free form at Formspree (or enable Netlify Forms) and paste its URL into `contact.formEndpoint`. Until then it shows a friendly "not connected" message. Use an email address you are comfortable having public, because it appears on the page.