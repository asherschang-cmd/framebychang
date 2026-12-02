# Plan: connect framebychang.com to GitHub Pages (written 2026-12-02)

Source: GitHub Docs "Managing a custom domain" and "Verifying your custom domain", read 2026-12-02.
Pass rule: https://framebychang.com and https://www.framebychang.com both load the site with a padlock (HTTPS),
and https://asherschang-cmd.github.io/framebychang/ redirects to framebychang.com.

Order matters: GitHub warns that setting DNS before adding the domain in GitHub can let someone else
host a site on your subdomains. So: verify, then add in GitHub, then DNS.

## Step 0 (Asher): buy framebychang.com at Cloudflare. Leave auto-renew on.

## Step 1 (Asher): verify the domain with GitHub (prevents takeovers)
1. GitHub: profile picture > Settings > Pages (under "Code, planning, and automation") > Add a domain.
2. Type framebychang.com > Add domain. GitHub shows a TXT record: name like
   _github-pages-challenge-asherschang-cmd and a long value.
3. Cloudflare: framebychang.com > DNS > Records > Add record. Type TXT, name and value from GitHub. Save.
4. Back in GitHub: the domain's three-dot menu > Continue verifying > Verify. (DNS can take up to 24 hours.)
Keep this TXT record forever.

## Step 2 (Asher): add the domain to the repo
GitHub repo > Settings > Pages > Custom domain: framebychang.com > Save.
This adds a file named CNAME to the repo on GitHub. Claude must run `git pull` before the next push.

## Step 3 (Asher): DNS records in Cloudflare (framebychang.com > DNS > Records)
Delete any default records Cloudflare added for @ or www first.
| Type | Name | Content |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | asherschang-cmd.github.io |
Set Proxy status to "DNS only" (gray cloud) on each [unchecked: GitHub's HTTPS certificate is
commonly reported to fail behind Cloudflare's proxy; not stated on the GitHub pages read].
Never add a wildcard record (*.framebychang.com): GitHub says it risks takeover even when verified.

## Step 4 (Asher): HTTPS
GitHub repo > Settings > Pages > tick "Enforce HTTPS". The option can take up to 24 hours to appear.

## Step 5 (Claude): verify
- Resolve-DnsName / curl framebychang.com and www: correct IPs, HTTP 200, HTTPS works.
- Old github.io link redirects. Update README, CLAUDE.md, status with the new address.
