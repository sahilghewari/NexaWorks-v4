# Blog admin setup (Supabase)

The blog admin lives at **/admin**. Team members sign in, write posts in a word-processor style
editor, and publish them to **/blog/your-post-slug**. Posts, sign-ins and images are stored in
Supabase.

## 1. Create the database tables (once)

1. Open your Supabase project, then **SQL Editor → New query**.
2. Paste the whole of `blog-schema.sql`.
3. In section 6 at the bottom, replace the two placeholder emails with your team's real sign-in emails.
4. Click **Run**. It is safe to run again later.

## 2. Lock down sign-ups and set the links

In **Authentication**:

- **Sign In / Providers → Email**: keep Email on, and turn **off** "Allow new users to sign up".
  Only people you invite can get an account.
- **URL Configuration**:
  - Site URL: `https://mustercs.com`
  - Redirect URLs: add `https://mustercs.com/admin/reset-password` and
    `http://localhost:3002/admin/reset-password`

## 3. Connect the website

Copy two values from **Project Settings → API** (or **Data API**):

| Variable | Where |
|---|---|
| `NEXT_PUBLIC_BLOG_SUPABASE_URL` | Project URL |
| `NEXT_PUBLIC_BLOG_SUPABASE_KEY` | the `anon` / publishable key |

Add both to `.env.local` for local work, and to **Vercel → Project → Settings → Environment
Variables** for the live site, then redeploy. Both are safe to expose: row-level security decides
what anyone can read or write. Never add the `service_role` key; it is not needed.

## 4. Add a team member

1. **Authentication → Users → Add user → Send invitation**, with their email.
   They get an email, click the link, and set a password at `/admin/reset-password`.
   (Or choose **Create new user** and give them a password directly.)
2. Add the same email to the editors list. In the SQL Editor:

   ```sql
   insert into public.blog_editors (email, name) values ('name@company.com', 'Their Name');
   ```

   To remove someone: `delete from public.blog_editors where email = 'name@company.com';`
   and delete their user in Authentication.

Supabase's built-in email sender only allows a few emails an hour. For a bigger team, connect your
own SMTP under **Authentication → Emails → SMTP Settings**, or use **Create new user** instead of
invitations.

## How publishing works

- **Save draft** keeps the post private. Only editors see drafts.
- **Publish** makes it live at `/blog/slug`. Leave the publish date empty to use "now", or pick a
  future date to schedule it: the post stays hidden until then.
- The blog list, the post page and the sitemap refresh straight away when you save, and at least
  every 5 minutes otherwise.
- Images (cover and inline) go to the public `blog-images` storage bucket. Max 5 MB each.
