# Google Sheets lead capture

The website sends enquiry details to a Google Apps Script web app. The script must be bound to the Google Sheet where you want leads saved.

1. Create or open the Google Sheet that should receive enquiries.
2. In that sheet, choose **Extensions → Apps Script**. Replace the starter code with `Code.gs` from this folder and save.
3. In Apps Script, choose **Deploy → New deployment → Web app**. Set **Execute as** to your account and **Who has access** to **Anyone**, then deploy and authorize it.
4. Copy the deployed web app URL ending in `/exec` into a `.env.local` file in the project root:

   ```env
   VITE_GOOGLE_SHEETS_WEB_APP_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```

5. Restart the Vite server and submit a test enquiry. The script creates a `Leads` tab on the first submission.

The web app URL is public so the website can submit enquiries; do not put private credentials or expose the spreadsheet itself. For a public production site, monitor the sheet for spam and consider adding a CAPTCHA or a server-side rate limit.
