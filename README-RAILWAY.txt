WOOFIT static website on Railway (nginx in Docker)

FORM SETUP (already done)
 Formspark form ID NRJgG3KfC is set in javascript.js.
 In your Formspark dashboard, make sure the notification email for this form is
 aarthigprakash@gmail.com. Messages also appear under the form's Submissions tab.

DEPLOY
 1. Create a GitHub repository and upload the CONTENTS of this folder to its root:
    Dockerfile, default.conf.template, index.html, styles.css, javascript.js
 2. Railway -> New Project -> Deploy from GitHub repo -> choose the repo.
 3. Railway detects the Dockerfile and builds it automatically.
 4. Service -> Settings -> Networking -> Generate Domain.
 5. Open the domain, submit the contact form, and check Formspark Submissions + your Gmail.
