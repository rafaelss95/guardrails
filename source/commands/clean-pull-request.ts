import { reportProblems } from '#source/checks/report';
import { attributionLines, withoutAttribution } from '#source/tool-attribution';

const SHORT_SHA_LENGTH = 7;
const apiAddress = 'https://api.github.com';
const { GITHUB_REPOSITORY, GITHUB_TOKEN, PULL_REQUEST_NUMBER } = process.env;

async function cleanPullRequest(
  repository: string,
  token: string,
  pullRequestNumber: string,
): Promise<ReadonlyArray<string>> {
  const pullRequestAddress = `${apiAddress}/repos/${repository}/pulls/${pullRequestNumber}`;
  const headers = { accept: 'application/vnd.github+json', authorization: `Bearer ${token}` };
  const pullRequestResponse = await fetch(pullRequestAddress, { headers });
  const pullRequest = (await pullRequestResponse.json()) as PullRequest;
  const body = pullRequest.body ?? '';
  if (attributionLines(body).length > 0) {
    await fetch(pullRequestAddress, {
      body: JSON.stringify({ body: withoutAttribution(body) }),
      headers,
      method: 'PATCH',
    });
    process.stdout.write('removed the tool attribution from the description\n');
  }
  const commitsResponse = await fetch(`${pullRequestAddress}/commits?per_page=100`, { headers });
  const commits = (await commitsResponse.json()) as ReadonlyArray<PullRequestCommit>;
  const problems: string[] = [];
  for (const { commit, sha } of commits) {
    for (const line of attributionLines(commit.message)) {
      problems.push(
        `commit ${sha.slice(0, SHORT_SHA_LENGTH)} carries "${line}", amend it before merging`,
      );
    }
  }
  return problems;
}

process.exitCode =
  GITHUB_REPOSITORY == null || GITHUB_TOKEN == null || PULL_REQUEST_NUMBER == null
    ? reportProblems([
        'toolkit pull-request needs GITHUB_REPOSITORY, GITHUB_TOKEN, and PULL_REQUEST_NUMBER',
      ])
    : reportProblems(await cleanPullRequest(GITHUB_REPOSITORY, GITHUB_TOKEN, PULL_REQUEST_NUMBER));

type PullRequest = { body: string | null };

type PullRequestCommit = { commit: PullRequestCommitDetails; sha: string };

type PullRequestCommitDetails = { message: string };
