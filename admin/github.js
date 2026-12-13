const OWNER = 'rudragoyal07';
const REPO = '/repos/' + OWNER + '/My-Portfolio-Website';
const CATALOG = 'data/projects.json';

async function request(path, token, method = 'GET', body) {
  const response = await fetch('https://api.github.com' + path, {
    method,
    cache: 'no-store',
    credentials: 'omit',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: 'Bearer ' + token,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    const detail = (await response.json().catch(() => ({}))).message || '';
    if (response.status === 409 || /fast.forward|reference update failed/i.test(detail)) {
      throw new Error('GitHub has newer changes. Your draft is still here. Copy your edits and reopen the dashboard before saving again.');
    }
    if (response.status === 401) throw new Error('GitHub declined the token. Check its value and expiry date.');
    if (response.status === 403) throw new Error('GitHub denied this request. Check the token permissions and repository rules.');
    throw new Error(detail || 'GitHub could not complete the request (HTTP ' + response.status + ').');
  }
  return response.json();
}

export async function openCatalog(token) {
  const user = await request('/user', token);
  if (user.login.toLowerCase() !== OWNER) throw new Error('This dashboard is reserved for the portfolio owner.');
  const head = await request(REPO + '/commits/main', token);
  const file = await request(REPO + '/contents/' + CATALOG + '?ref=' + head.sha, token);
  const bytes = Uint8Array.from(atob(file.content), char => char.charCodeAt(0));
  const data = JSON.parse(new TextDecoder().decode(bytes));
  if (!Array.isArray(data.projects)) throw new Error('The project catalog has an unexpected format.');
  return { data, revision: { head: head.sha, tree: head.commit.tree.sha } };
}

export async function saveCatalog(token, data, revision, message, cover) {
  const git = REPO + '/git';
  const entries = [{ path: CATALOG, mode: '100644', type: 'blob', content: JSON.stringify(data, null, 2) + '\n' }];
  if (cover) {
    const blob = await request(git + '/blobs', token, 'POST', { content: cover.base64, encoding: 'base64' });
    entries.push({ path: cover.path, mode: '100644', type: 'blob', sha: blob.sha });
  }

  // Preserve the rest of the repository. Both file changes become visible
  // together, only when GitHub advances main to this commit.
  const tree = await request(git + '/trees', token, 'POST', { base_tree: revision.tree, tree: entries });
  const commit = await request(git + '/commits', token, 'POST', {
    message, tree: tree.sha, parents: [revision.head],
  });
  await request(git + '/refs/heads/main', token, 'PATCH', { sha: commit.sha, force: false });
  return { head: commit.sha, tree: tree.sha };
}
