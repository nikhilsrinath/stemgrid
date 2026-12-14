# GitHub setup for the lesson quality gate

The workflow in `.github/workflows/learn.yml` runs the gate on every pull request. Branch protection makes it
binding: nothing reaches `main` unless the gate passes, which is what lets an automated agent publish lessons
without a human. Do these steps **after** the pull request that adds the workflow is merged. Before that, GitHub has
never seen a check called `learn gate` and will not offer it in the list.

## 1. Allow auto-merge and squash merges

Repository page, then **Settings**, then **General**, then scroll to **Pull Requests**:

1. Tick **Allow squash merging**. Set its default message to **Pull request title and description**.
2. Untick **Allow merge commits** and **Allow rebase merging** if you want squash to be the only option (optional,
   but it keeps one commit per lesson, which is what the IndexNow step reads).
3. Tick **Allow auto-merge**.
4. Tick **Automatically delete head branches**.

## 2. Protect main

**Settings**, then **Branches**, then **Add branch ruleset** (or **Add classic branch protection rule**; both
work, the steps below are for a ruleset):

1. **Ruleset name**: `main`. **Enforcement status**: **Active**.
2. **Target branches**: **Add target**, then **Include default branch**.
3. **Bypass list**: leave empty, so the rule holds for admins and agents alike. If you need an escape hatch, add
   **Repository admin** with **For pull requests only**.
4. Tick **Restrict deletions** and **Block force pushes**.
5. Leave **Require a pull request before merging** off: no human review is required (owner's decision, 14 Dec 2026);
   the required check below already means every change to `main` must have passed the gate. Squash is the only
   merge method, set in step 1.
6. Tick **Require status checks to pass**:
   - Leave **Require branches to be up to date before merging** off: auto-merge does not update a branch, so a
     nightly pull request would wait forever whenever `main` moved after it was opened.
   - **Add checks**, type `learn gate`, pick the one from **GitHub Actions**.
7. **Create**.

## 3. How an agent then publishes

```sh
gh pr create --base main --head <branch> --title "Lesson: <title>" --body "<what changed>"
gh pr merge --auto --squash
```

The pull request merges on its own once `learn gate` passes, and stays open with the failures listed if it does
not. After the merge, the `indexnow` job pings IndexNow with the lessons the merge changed that are already live;
a lesson dated tomorrow is pinged at 00:05 IST, when it goes live, by `.github/workflows/guides-release.yml`. The
daily run that does this is section 4 of `docs/guides/WRITING.md`.

## The same thing from the command line

Run these as a repository admin (they make the same changes as the clicks above):

```sh
gh api -X PATCH repos/nikhilsrinath/stemgrid \
  -F allow_auto_merge=true -F allow_squash_merge=true -F delete_branch_on_merge=true \
  -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY

gh api -X PUT repos/nikhilsrinath/stemgrid/branches/main/protection --input - <<'JSON'
{
  "required_status_checks": { "strict": false, "checks": [{ "context": "learn gate" }] },
  "enforce_admins": true,
  "required_pull_request_reviews": null,
  "restrictions": null,
  "allow_force_pushes": false,
  "allow_deletions": false
}
JSON
```

## Things to know

- **Open pull requests made before the workflow existed** never report `learn gate`, so they cannot merge until
  they take in `main` (`git merge origin/main`, push) and the check runs on them.
- **Direct pushes to main stop working**, for everyone, once `enforce_admins` is on. Everything goes through a pull
  request, including your own quick fixes.
- **IndexNow needs no secret.** The key is in `apps/stemgrid/public/<key>.txt` (served at the site root, so it covers every page) and is public by design.
  Search engines fetch that file to check the key, so do not delete or rename it.
- **The IndexNow job waits for the deploy.** It polls the key file and each lesson URL for up to 10 minutes before it
  sends them. For a lesson that already existed, the old version answers 200 too, so the ping can land a little
  before the new version is live; search engines will still come back for it.
