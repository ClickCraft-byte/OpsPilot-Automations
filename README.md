# OpsPilot Automations — Next.js Website

A responsive Next.js website for OpsPilot Automations, with motion effects, service and pricing sections, FAQs, and a working server-side enquiry form.

## Requirements
- Node.js 20.9 or later (Node 22 is suitable)
- npm

## Run locally
1. Extract the ZIP and open a terminal in the project folder.
2. Install dependencies:

```bash
npm install
```

3. Configure the enquiry form (see below), then start the site:

```bash
npm run dev
```

4. Open http://localhost:3000

## Configure enquiry emails (required)
The contact form sends submissions through Web3Forms. The access key is read only by the Next.js server and is not exposed in browser code.

1. Open https://web3forms.com/.
2. Enter the business inbox where you want to receive enquiries and create a free access key. Complete any email verification Web3Forms requests.
3. In the project root, create a file named `.env.local`.
4. Add this line, replacing the example value with your real key:

```env
WEB3FORMS_ACCESS_KEY=your_real_access_key_here
```

5. Restart the development server after changing `.env.local`.
6. Submit a test enquiry and confirm that the message arrives in the inbox used to create the key.

**Important:** Never commit `.env.local` to GitHub or paste your access key into public code. `.env.local` is excluded by `.gitignore`. The `.env.example` file is only a template and does not contain a working key.

## Contact form behaviour
- Validates required fields in the browser and again on the server.
- Uses a hidden honeypot field as a basic spam deterrent.
- Sends the enquiry to Web3Forms from the server-side API route at `/api/contact`.
- Shows sending, success and failure states.
- Does not store enquiries in a database. Web3Forms processes the submission and delivers the email according to its service and privacy terms.

## Build check
```bash
npm run build
```

## Deploy to Vercel
1. Push the project to your Git repository or import the project folder into Vercel.
2. In Vercel, open **Project → Settings → Environment Variables**.
3. Add `WEB3FORMS_ACCESS_KEY` with your real Web3Forms key for Production (and Preview if you want to test preview deployments).
4. Redeploy after adding or changing the environment variable.
5. Test the live contact form and confirm the email arrives.

Do not add the secret key to source code, `NEXT_PUBLIC_` variables, screenshots or public messages. Review the current terms and privacy policies of your hosting and form providers before commercial use.

## Launch checklist
- [ ] Create and verify the Web3Forms access key.
- [ ] Add `WEB3FORMS_ACCESS_KEY` to `.env.local` and Vercel environment variables.
- [ ] Test a real enquiry end-to-end.
- [ ] Add your business contact details and any legally required business/privacy information.
- [ ] Review indicative package prices and project scope before accepting paid work.

Demo workflow visuals are illustrative concepts, not client case studies or performance claims. No testimonials, client logos, certifications or guaranteed savings are claimed.

## Lead Management interactive demo

The Services card **Lead management** now opens an interactive, illustrative workflow demo. Visitors can edit sample lead details and run a four-stage simulation:

1. Capture a new enquiry.
2. Prepare a CRM record.
3. Prepare a follow-up task.
4. Prepare an internal team notification.

This is a front-end simulation only. It does not connect to a live CRM, send emails, create tasks, or notify a real team. The other five service cards remain service descriptions for now; their individual demos will be built next.

### Updating the existing GitHub repository

1. Extract this ZIP on your computer.
2. Open the extracted `opspilot-automations` folder.
3. Upload/replace the contents of that folder in the **root** of your existing GitHub repository (do not upload the ZIP itself and do not create an extra nested project folder).
4. Commit the changes. Vercel should redeploy from the connected repository.

Keep your existing Vercel environment variable `WEB3FORMS_ACCESS_KEY` configured. Do not commit `.env.local` or the real access key to GitHub.
