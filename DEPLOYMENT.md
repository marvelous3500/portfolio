# Deployment Guide (Alternative)

Since your Netlify account is checking permissions, here are two excellent free alternatives.

## Option 1: Vercel (Best Performance)

If your GitHub account (`marvelous3600`) is working, **Vercel** is the industry standard.

1.  **Push your code to GitHub** (Use the `marvelous3600` account as discussed).
2.  Go to [vercel.com](https://vercel.com) and sign up with GitHub.
3.  Click **"Add New Project"**.
4.  Import your `portfolio` repository.
5.  Click **Deploy**.

## Option 2: Surge.sh (Easiest - Command Line Only)

If you are having trouble with GitHub or just want it online **right now**, use Surge. It deploys your built files directly from your computer.

**Prerequisite:** I have already run `npm run build` for you, so your `dist` folder is ready.

**Steps:**

1.  **Run Surge** (in terminal):
    ```bash
    npx surge dist
    ```

2.  **Follow the prompts**:
    - Enter your email.
    - Create a password.
    - It will suggest a domain (e.g., `silly-walk.surge.sh`). You can delete it and type a custom one like `marvelous-portfolio.surge.sh`.

3.  **Done!** Your site is live.
