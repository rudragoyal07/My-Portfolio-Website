import { prepareCover } from './cover.js';
import { openCatalog, saveCatalog } from './github.js';
import { projectUrl, statusLabels } from '../js/ui/projectContent.js';

const $ = id => document.getElementById(id);
const form = $('editor');
const field = name => form.elements.namedItem(name);
const textFields = ['title', 'category', 'shortDescription', 'description', 'timeline', 'status'];
const listFields = ['features', 'challenges', 'futureImprovements'];
const linkFields = ['github', 'live', 'demo', 'demoLabel'];
let token = '';
let catalog;
let revision;
let selected;
let previewUrl;
let dirty = false;
let saving = false;

for (const [value, label] of Object.entries(statusLabels)) {
  field('status').add(new Option(label, value));
}

function message(text, error = false) {
  $('message').textContent = text;
  $('message').classList.toggle('error', error);
}

function canLeave() {
  return !saving && (!dirty || confirm('Discard the unsaved changes to this project?'));
}

function preview() {
  const image = $('preview');
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  const file = field('coverFile').files[0];
  previewUrl = file ? URL.createObjectURL(file) : null;
  const thumbnail = field('thumbnail');
  thumbnail.disabled = Boolean(file);
  thumbnail.required = !file;
  thumbnail.setCustomValidity('');
  $('clear-file').hidden = !file;
  const path = thumbnail.value.trim();
  // Uploaded covers can be previewed from their commit while Netlify deploys.
  let src = previewUrl || projectUrl(path, true);
  if (!file && path.startsWith('./images/projects/uploads/') && revision) {
    src = 'https://raw.githubusercontent.com/rudragoyal07/My-Portfolio-Website/' + revision.head + '/' + path.slice(2);
  }
  image.hidden = !src;
  if (src) image.src = src;
  else image.removeAttribute('src');
}

function select(project) {
  selected = project;
  form.reset();
  for (const element of form.elements) element.setCustomValidity?.('');
  for (const key of textFields) field(key).value = project?.[key] || (key === 'status' ? 'completed' : '');
  for (const key of listFields) field(key).value = (project?.[key] || []).join('\n');
  for (const key of linkFields) field(key).value = project?.links?.[key] || '';
  field('technologies').value = (project?.technologies || []).join(', ');
  field('featured').checked = Boolean(project?.featured);
  field('thumbnail').value = project?.media?.thumbnail || '';
  field('alt').value = project?.media?.alt || '';
  $('editor-title').textContent = project ? 'Edit project' : 'New project';
  $('delete').hidden = !project;
  dirty = false;
  preview();

  const buttons = catalog.projects.map(item => {
    const button = document.createElement('button');
    button.textContent = item.title;
    button.setAttribute('aria-current', String(item.id === project?.id));
    button.addEventListener('click', () => {
      if (item.id !== selected?.id && canLeave()) { message(''); select(item); }
    });
    return button;
  });
  $('list').replaceChildren(...buttons);
}

$('login-form').addEventListener('submit', async event => {
  event.preventDefault();
  const login = event.currentTarget;
  const input = login.elements.namedItem('token');
  login.querySelector('button').disabled = true;
  message('Opening the catalog…');
  try {
    const value = input.value.trim();
    const result = await openCatalog(value);
    token = value;
    catalog = result.data;
    revision = result.revision;
    select(catalog.projects[0]);
    input.value = '';
    $('login').hidden = true;
    $('workspace').hidden = $('logout').hidden = false;
    message('');
  } catch (error) {
    message(error.message, true);
  } finally {
    login.querySelector('button').disabled = false;
  }
});

$('logout').addEventListener('click', () => {
  if (!canLeave()) return;
  dirty = false;
  token = '';
  location.reload();
});
$('new').addEventListener('click', () => {
  if (canLeave()) {
    message('');
    select(null);
    field('title').focus();
  }
});
field('coverFile').addEventListener('change', () => {
  dirty = true;
  message('');
  preview();
});
$('clear-file').addEventListener('click', () => {
  field('coverFile').value = '';
  field('coverFile').setCustomValidity('');
  dirty = true;
  message('');
  preview();
});
field('thumbnail').addEventListener('change', preview);
$('preview').addEventListener('error', () => {
  $('preview').hidden = true;
  message('The cover preview could not be loaded. Check the selected file or image location.', true);
});
form.addEventListener('input', event => {
  dirty = true;
  event.target.setCustomValidity?.('');
});
window.addEventListener('beforeunload', event => {
  if (dirty || saving) { event.preventDefault(); event.returnValue = ''; }
});

function readProject() {
  const value = name => field(name).value.trim();
  const list = (name, separator) => value(name).split(separator).map(item => item.trim()).filter(Boolean);
  const next = { ...selected, id: selected?.id || crypto.randomUUID() };
  for (const key of textFields) next[key] = value(key);
  for (const key of listFields) next[key] = list(key, '\n');
  next.technologies = list('technologies', ',');
  next.featured = field('featured').checked;
  next.media = { ...selected?.media, thumbnail: value('thumbnail'), alt: value('alt') };
  next.links = { ...selected?.links };
  for (const key of linkFields) next.links[key] = value(key) || null;
  return next;
}

async function publish(projects, summary, nextId, file) {
  if (saving) return;
  saving = true;
  $('workspace').inert = true;
  $('logout').disabled = true;
  message('Saving to GitHub…');
  const next = { ...catalog, projects };
  try {
    let cover;
    if (file) {
      message('Preparing the cover image…');
      cover = await prepareCover(file);
      const project = projects.find(item => item.id === nextId);
      project.media.thumbnail = './' + cover.path;
    }
    message('Committing the project to GitHub…');
    revision = await saveCatalog(token, next, revision, summary, cover);
    catalog = next;
    select(projects.find(project => project.id === nextId) || projects[0]);
    message('Saved on GitHub. Netlify will publish the update after deployment.');
    const link = document.createElement('a');
    link.href = 'https://github.com/rudragoyal07/My-Portfolio-Website/commit/' + revision.head;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'View commit ↗';
    $('message').append(link);
  } catch (error) {
    message(error.message, true);
  } finally {
    $('workspace').inert = false;
    $('logout').disabled = false;
    saving = false;
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const project = readProject();
  for (const key of ['title', 'shortDescription', 'alt']) {
    if (!field(key).value.trim()) field(key).setCustomValidity('Enter a value for this field.');
  }
  for (const key of ['github', 'live', 'demo']) {
    if (project.links[key] && !projectUrl(project.links[key])) field(key).setCustomValidity('Enter an HTTP or HTTPS URL.');
  }
  const file = field('coverFile').files[0];
  if (!file && !projectUrl(project.media.thumbnail, true)) field('thumbnail').setCustomValidity('Enter an image URL or portfolio path.');
  if (!form.reportValidity()) return;
  const projects = selected
    ? catalog.projects.map(item => item.id === selected.id ? project : item)
    : [...catalog.projects, project];
  publish(projects, (selected ? 'Update project: ' : 'Add project: ') + project.title, project.id, file);
});

$('delete').addEventListener('click', () => {
  if (!selected || !confirm('Remove “' + selected.title + '” from the public portfolio?')) return;
  publish(catalog.projects.filter(item => item.id !== selected.id), 'Remove project: ' + selected.title);
});
