// A nav item is active on its own page and the pages below it (/blogs on /blogs/some-post);
// Home only on / itself, because every path starts with "/"
export function isActiveRoute(pathname, url) {
	return url === '/' ? pathname === '/' : pathname.startsWith(url);
}
