# Abdullah Sajid — Personal Portfolio

A responsive, dark-themed portfolio for Abdullah Sajid, built with plain HTML, CSS, and JavaScript. No build step or package installation is required, and the site can be hosted directly on GitHub Pages.

> The portfolio includes Abdullah's name, Peshawar Model School, and Hadaf College. The project cards are clearly marked practice ideas, not claims of completed work. Add your email and profile photo before publishing.

## Run locally in VS Code

1. Open this `portfolio` folder in VS Code.
2. Open `index.html` in a browser. For a local web server, install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.
3. Keep the browser developer console open while editing to spot JavaScript errors.

The site also works by opening `index.html` directly; using a local server is recommended for a more realistic deployment preview.

## Personalize the portfolio

### Name, title, and intro

In `index.html`, update the page title and SEO description in `<head>`, then edit the name, introduction, and footer if needed. The current title is "Aspiring Web Developer."

### Profile image and favicon

The profile image is `assets/images/abdullah-sajid.jpg`. Replace it with another optimized image if you want to, then update the image `src` and `alt` text in `index.html`. Replace `assets/images/favicon.svg` to customize the browser icon.

### Downloadable CV

The Download CV button currently downloads `assets/abdullah-sajid-cv.txt`, an editable starter rather than a finished resume. Replace it with your own PDF (for example, `assets/abdullah-sajid-cv.pdf`) and update the button's `href` in `index.html`.

### Skills, education, and experience

The Skills section lists beginner-level HTML, CSS, JavaScript, and responsive layout topics. In the Journey section, Peshawar Model School and Hadaf College are included without guessed dates or qualifications. Add your class, program, or study years only if you want to share them. No work experience is invented.

### Projects and links

The cards are beginner-friendly practice ideas, not completed projects. Replace each with a project you have actually built before presenting the site publicly. Edit its title, description, technology tags, image, and accessible image description in `index.html`. Project preview illustrations live in `assets/images/`.

Open `script.js` and fill in the matching project URLs under `portfolioConfig.projects`. For example:

```js
studyPlanner: {
  github: "https://github.com/your-name/your-project",
  demo: "https://your-name.github.io/your-project"
}
```

Only valid HTTP(S) URLs are shown as project links. Leave either value empty if you do not have a real repository or live demo. The sample project URLs above are examples for editing; they are not configured on the site.

### Contact and social links

In `script.js`, add your email to `portfolioConfig.email` and add real profile URLs under `portfolioConfig.social`. Leave a value empty to keep that link hidden. Until an email is configured, the form explains that it is not ready rather than opening a fake email address.

After you add an email, the contact form validates the fields and opens the visitor's default email app with a prepared message. It does not store or send form data through a server. A hosted form service or backend is needed for direct in-page submissions.

The footer includes the requested note, "Submitted to Sir Ihsan."

## Upload to GitHub

1. Create a new, empty repository on GitHub (for example, `my-portfolio`).
2. In VS Code, open the terminal in this `portfolio` folder.
3. Initialize Git and push the files:

   ```bash
   git init
   git add .
   git commit -m "Create personal portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

   Replace the remote URL with the URL for your repository. If you already have a Git repository, add and commit these files in that repository instead of running `git init`.

## Publish with GitHub Pages

1. Open the repository on GitHub and select **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/(root)` folder, then select **Save**.
4. Wait for the Pages deployment to finish. GitHub will show the published URL in the Pages settings.

For a project repository, the usual URL is `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`. All site assets use relative paths, so the site works from this project subpath as well as a custom domain. After updating files, push the changes to `main` and Pages will redeploy.

## Project files

```text
portfolio/
├── assets/
│   ├── images/
│   │   ├── favicon.svg
│   │   ├── abdullah-sajid.jpg
│   │   ├── project-focus.svg
│   │   ├── project-goodfolk.svg
│   │   └── project-rituals.svg
│   └── abdullah-sajid-cv.txt
├── .gitignore
├── index.html
├── README.md
├── script.js
└── styles.css
```
