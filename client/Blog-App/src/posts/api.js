import { Platform } from 'react-native';

const localHost = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
const apiUrl = (process.env.EXPO_PUBLIC_BLOG_API_URL || `http://${localHost}:5000`).replace(/\/+$/, '');

async function request(path, options) {
  const response = await fetch(`${apiUrl}${path}`, options);
  if (!response.ok) {
    throw new Error(`Blog API returned HTTP ${response.status}`);
  }
  return response.json();
}

export async function getPosts(signal) {
  const posts = await request('/posts/getposts', { signal });
  if (!Array.isArray(posts)) {
    throw new Error('Blog API did not return a list of posts');
  }
  return posts;
}

export function createPost(title, description) {
  return request('/posts/addpost', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description }),
  });
}

const dateFormat = new Intl.DateTimeFormat(undefined, {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

export function formatPostDate(value) {
  // The Go API can return a MySQL date or datetime. Use its calendar day.
  const day = typeof value === 'string' && value.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
  if (!day) return '';
  const date = new Date(`${day}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? '' : dateFormat.format(date);
}
