/**
 * DATA LAYER — projectsRepository.js
 *
 * This is the ONLY file that knows where project data comes from.
 * To migrate from projects.json → Supabase, change ONLY this file.
 * The rendering layer (projects.js) and UI (projectCard.js) remain untouched.
 *
 * Future Supabase swap:
 *   import { createClient } from '@supabase/supabase-js'
 *   const supabase = createClient(URL, KEY)
 *   export async function getProjects() {
 *     const { data } = await supabase.from('projects').select('*')
 *     return data
 *   }
 */

const DATA_URL = './data/projects.json';

/**
 * Fetch all projects from the data source.
 * @returns {Promise<Array>} Array of project objects
 */
export async function getProjects() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return Array.isArray(data.projects) ? data.projects : [];
  } catch (err) {
    console.warn('[ProjectsRepository] Failed to load projects:', err.message);
    return [];
  }
}

/**
 * Fetch a single project by ID.
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
export async function getProjectById(id) {
  const projects = await getProjects();
  return projects.find(p => p.id === id) ?? null;
}

/**
 * Fetch featured projects only.
 * @returns {Promise<Array>}
 */
export async function getFeaturedProjects() {
  const projects = await getProjects();
  return projects.filter(p => p.featured === true);
}
