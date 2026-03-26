import DropoffLocation from '$lib/data/DropoffLocation.json';

// Page settings and page data.
// Returned values are available as `data` in +page.svelte.
export function load() {
  return {
    // Set to false to hide the NYCity News Service header
    showHeader: true,
    // Set to false to hide the site footer
    showFooter: true,
    DropoffLocation,
  };
}