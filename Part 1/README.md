# Your website: setup and updating

## Put it online (free, about 15 minutes, once)

1. Make a free account at github.com. Your username becomes part of your address, so pick something like `aashigurijala`.
2. Click **+**, then **New repository**. Name it exactly `yourusername.github.io` and choose **Public**. Create it.
3. Unzip this folder. Your files are in two parts because GitHub takes up to 100 files at a time.
4. On the new page, click **uploading an existing file**. Open **Part 1**, select everything inside it and drag it all in. Wait for every file to finish, then click **Commit changes**.
5. Click **Add file**, then **Upload files**. Open **Part 2** and drag in the whole **assets** folder, not the files inside it. It holds your opening film, so give it a few minutes. Click **Commit changes**.
6. Go to **Settings**, then **Pages**. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
7. Wait about 10 minutes. Your site is at `https://yourusername.github.io`.

Everything in a public repository can be read by anyone, including unpublished files. Don't upload drafts you want kept private.

## Get it on Google

1. Go to search.google.com/search-console and add your address as a **URL prefix** property.
2. Choose the **HTML tag** method. Copy only the code inside `content="..."`.
3. On GitHub, open `_config.yml`, click the pencil, and paste the code between the quotes after `google:`. Commit, wait a few minutes, then click **Verify**.
4. In Search Console, open **Sitemaps** and submit `sitemap.xml`.
5. Link to the site from Goodreads, your Amazon author page and social profiles. This helps Google find and trust it.

Google decides when to list a new site. It can take days or weeks.

## Your full editor (edit, delete)

Your site has a private writing page at `yourusername.github.io/write/`, linked from your upload page. You need a GitHub access token to sign in, which only takes a minute to make:

1. On GitHub, go to **Settings**, **Developer settings**, **Personal access tokens**, **Fine-grained tokens**, then **Generate new token**.
2. Under **Repository access**, choose **Only select repositories** and pick your site.
3. Under **Permissions**, set **Contents** to **Read and write**. Generate it and copy the token.
4. Open your writing page, choose **Sign In Using Access Token**, and paste it. Treat it like a password and never share it.

Choose **Blog posts**, make your change, and save. It appears on your site a few minutes later.

## Uploading a piece to your blog

Use the same token on your upload page, `yourusername.github.io/upload/` (**Author login** in the footer). Choose a Word (.docx) or text file, or type straight into the box. Read it over, paste your token and press **Post it**. The date and time are added for you, in Eastern Time.

Only the text is posted. The Word file itself, with any comments or tracked changes, never leaves your computer.

## Contact form (fan mail and questions)

1. Go to web3forms.com, enter the email address where you want your mail, and create an access key. They email it to you.
2. On GitHub, open `_config.yml` and paste the key between the quotes after `contact_key:`. Commit.
3. Send yourself a test message. Check your spam folder the first time.

Readers never see your email address. Until you add the key, the page says your inbox is opening soon.

## Comments and likes

1. Make an account at disqus.com and choose to install Disqus on your site. It gives you a **shortname**.
2. On GitHub, open `_config.yml` and paste the shortname between the quotes after `disqus:`. Commit.
3. In Disqus settings, turn on **Guest Commenting** so readers don't need an account, and turn on **Reactions** for likes.

Guest comments wait for your approval before they appear. The free plan shows ads. Check Disqus's current pricing if you want them gone.

## Launch list and presale email

Readers join from the sign-up box on your **Upcoming news** post. Buttondown keeps the list, asks each person to confirm, and adds the unsubscribe link. It's free up to 100 subscribers. Check its current pricing before you grow past that.

**Turn on sign-ups**

1. Make an account at buttondown.com and pick a username.
2. On GitHub, open `_config.yml` and paste the username between the quotes after `buttondown:`. Commit.
3. Sign up with your own email to test it.

**Turn on the automatic email**

1. In Buttondown's settings, find your **API key** and copy it. Treat it like a password.
2. On GitHub, open your repository's **Settings**, then **Secrets and variables**, **Actions**, **New repository secret**. Name it `BUTTONDOWN_API_KEY`, paste the key and save. Never put the key in a file.
3. Open `_automation/presale-email.yml` and copy everything in it.
4. Go back to the main page of your repository. Choose **Add file**, **Create new file**, and name it exactly `.github/workflows/presale-email.yml`. Paste, then commit.

**On presale day**

In your full editor, open **Presale**, paste the store link, read over the message, switch **The presale is open** on, and save. The Presale page changes first. Then the email goes to everyone on the list, once. Later edits don't send it again. The **Actions** tab on GitHub shows whether it worked.

## Visitor counter

GoatCounter counts visits without cookies or personal data. Only you see the numbers, unless you choose to share them.

1. Make a free account at goatcounter.com and pick a code. Your numbers will be at `yourcode.goatcounter.com`.
2. On GitHub, open `_config.yml` and paste the code between the quotes after `goatcounter:`. Commit.
3. Open your site, then check your GoatCounter page. The first visit appears there soon after.

## Updating

| To do this | Go here on GitHub |
|---|---|
| Upload or write a blog post | Your upload page |
| Open the presale | Full editor, **Presale** |
| Edit or delete a post | Your full editor |
| Change the Star Crossed summary | Full editor, **Book summaries**. It shows on the home and Nakshatra pages. |
| Add character art | `artwork`: Upload files (JPG, PNG, WebP or GIF). Each one is framed for you. The file name makes the nameplates: `Kali-and-Jade--Star-Burst.jpg` shows Kali and Jade in the *Star Burst* section. A number and two dashes at the front sets the order. |
| Add or replace a book cover | `covers`: upload `star-crossed.jpg`, `star-burst.jpg` `star-fall.jpg`, `three-fifths.jpg`, `three-fifths-2.jpg` or `golden.jpg`. |
| Change the quotes on the Nakshatra page | `_data/quotes.yml` |
| Change book descriptions or store links | `_data/books.yml` |
| Add a research paper | `_data/research.yml` |
| Add a journalism piece | `_data/past.yml` |
| Change the big line on the home page | `index.html` |
| Edit Three Fifths and Golden | `_data/early.yml` |
| Edit the sample chapters | `sample.html` |
| Edit your story | `about.html` |
| Add your email, or change Instagram, TikTok or LinkedIn | `_config.yml` |

A post dated in the future stays hidden from the site until the site is next updated after that date.

## Adding a word to the glossary

Open `_data/glossary.yml` and copy any line that starts with `- {lang:`. Change the word, its script, how to say it, what it means and which book it is in. Leave the script as "" if there isn't one. The stars in each constellation are drawn in `_includes/stars-*.svg`, one per word. New words still show up without a star.

## The opening scene

The Voltrix and Titan animation plays each time the home page opens. It lives in `assets/intro.js`, and the drawings it uses are in `assets/intro`. The thunder and bells are made in code, so there is no sound file. Browsers keep a page silent until the visitor clicks something, so a Play with sound button shows when sound is blocked; it restarts the scene with sound. To turn it off, delete the first `<script>` line in `index.html`.
