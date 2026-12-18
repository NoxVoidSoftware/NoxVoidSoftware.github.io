---
title: "Introducing Wishly: A Public Feedback Portal for Jira Product Discovery"
seoTitle: "Wishly: Public Feedback Portal for Jira Product Discovery"
description: "Customers vote on your Jira Product Discovery ideas without an Atlassian account. Votes and company counts land in JPD fields within seconds, and voters hear back when ideas ship."
date: "2026-12-18"
category: "Product Release"
readTime: "5 min read"
slug: "wishly-release"
---

Today we are excited to announce that **Wishly: Public Feedback Portal for Jira Product Discovery** is live on the [Atlassian Marketplace](https://marketplace.atlassian.com/apps/3839714471/wishly-public-feedback-portal-for-jira-product-discovery?tab=overview).

Wishly gives your customers a branded place to vote on ideas, suggest new ones and follow your roadmap, without an Atlassian account. Every vote lands in your Jira Product Discovery (JPD) fields within seconds, so your team prioritizes with real customer demand, right where it already makes decisions.

![Wishly public feedback portal](../assets/marketplace/wishly/screenshot-1-ideas.png)

---

## The Gap Between Customers and Jira Product Discovery

Jira Product Discovery is a great place to decide what to build. But the people you build for usually can't take part:

1. **Customers can't vote.** JPD can publish views, but people outside your site can only look at them. They can't vote, and they can't suggest an idea.
2. **Feedback lives somewhere else.** Teams end up with a separate feedback tool, and someone copies vote counts into JPD by hand, or not at all.
3. **"118 votes" doesn't say enough.** For a B2B product, it matters whether those votes come from one enthusiastic company or from ten different customers.
4. **Customers never hear back.** Ideas ship, but the people who asked for them don't find out unless someone remembers to tell them.

---

## How Wishly Closes the Gap

### 1. A Public Portal, Without Atlassian Accounts
Choose which JPD ideas are public, and Wishly publishes them to a portal with your name, logo and accent colour. Titles, summaries and statuses stay in sync with JPD. Customers vote in one click, search, sort by Trending, and browse the **Ideas**, **Roadmap** and **Shipped** tabs on desktop or phone, in light or dark mode.

![Idea page with team update and merged requests](../assets/marketplace/wishly/screenshot-2-idea.png)

### 2. Votes and Companies in Your JPD Fields
Votes are written to ordinary JPD **Number** fields, typically within 5–10 seconds, ready for views, sorting and formulas. Wishly also counts the **companies** behind each idea, based on confirmed work email domains. Gmail-style public addresses are left out of company counts, so "10 companies" really means ten different customers.

### 3. Suggestions You Moderate in Jira
Customers can suggest new ideas, and Wishly shows similar existing ideas as they type, so they vote instead of creating duplicates. Suggestions wait in the **Wishly Inbox** inside Jira, where your team approves them as new JPD ideas, merges them into existing ones, or rejects them. Approved and merged suggestions add a "Customer feedback" comment to the JPD idea with the suggestion text and the company domain, never the person's email. Merged requests appear on the idea page as **Also requested as**.

![Suggest an idea with similar ideas shown first](../assets/marketplace/wishly/screenshot-4-suggest.png)

### 4. Close the Loop Automatically
When an idea moves to **Planned**, **In progress** or **Shipped** in JPD, voters and followers get an email, and you choose which moves send one. Anyone can click **Email me when it ships** on an idea page, and an **Update from the team** note, read from a JPD field, explains what's happening in your own words. The public roadmap updates itself from your JPD statuses.

![Public roadmap driven by JPD statuses](../assets/marketplace/wishly/screenshot-3-roadmap.png)

### 5. Private Boards for B2B
Need the board for your customers only? Restrict it to their email domains (for example `acme.com`) and visitors from other domains see a sign-in screen instead of your ideas. You can also count only confirmed votes.

### 6. Easy, Passwordless Sign-in
Voters confirm with a one-time email link or continue with **Google** or **GitHub**. Wishly only reads the verified email address, uses it to confirm votes and send the updates the voter asked for, and never shows it on the portal or writes it to Jira.

### 7. Embed It Where Your Customers Are
Add the portal to your website or help center as a full page, or as a **Feedback** button that opens it in a popup panel, with a single script tag.

---

## Privacy and Security

Wishly has two parts: the Jira side runs on **Atlassian Forge**, and the public portal is hosted by NoxVoid on **Cloudflare**.

- **Only what you publish leaves Jira:** the title, summary, public status and team update of ideas you mark public, plus your portal's branding. No other fields, comments, attachments or Jira users.
- **Signed and protected:** messages between Jira and the portal are signed, voter cookies are signed, sign-in links are single-use, and Cloudflare Turnstile keeps bots away from your vote counts.
- **Clean uninstall:** when you uninstall Wishly, your portal data is deleted.

Read the details in our [Privacy Policy](../privacy-wishly.html) and [Security](../security-wishly.html) pages.

---

## Get Started in Minutes

1. Install **Wishly** from the [Atlassian Marketplace](https://marketplace.atlassian.com/apps/3839714471/wishly-public-feedback-portal-for-jira-product-discovery?tab=overview) on a Jira Cloud site with Jira Product Discovery.
2. Open **Jira settings → Apps → Wishly** and pick your JPD project.
3. Create a **Number** field for portal votes in JPD. Wishly walks you through it, then select it in **Jira fields**.
4. Mark a few ideas as public and copy your portal link from **Share & embed**.

Portal voters never count toward your price: you pay per Jira user, not per customer who votes. Wishly is **free for teams of up to 10 users**.

- **Marketplace Listing:** [Install Wishly on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3839714471/wishly-public-feedback-portal-for-jira-product-discovery?tab=overview)
- **Product Overview:** [Wishly for Jira Product Discovery](../wishly-jira.html)
- **End-User Documentation:** [Wishly Knowledge Base](https://decorous-humerus-392.notion.site/Wishly-End-User-Knowledge-Base-421c1158ccb881dbb0ceffd36fe9b7c3)
- **Support & Inquiries:** Reach out to our team anytime at [support@collectly.cloud](mailto:support@collectly.cloud).
