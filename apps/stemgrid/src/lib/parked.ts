/* Pages that are kept in the code but switched off in the app for now (owner decision, 7 Dec 2026): the learner app is
   only the new StemGrid UI (/learn and what it links to). A parked page sends every visitor to /learn (src/proxy.ts),
   and links to it are hidden. To bring one back, take it out of this list. Nothing parked is deleted.
   - /projects: saved simulator builds
   - /tinkerai: the TinkerAI tutorial gallery, plus tutorials in the simulator (/simulator?tutorial=...)
   - /course: the Quark kit parts course */
export const PARKED: string[] = ['/projects', '/tinkerai', '/course'];

export const isParked = (path: string) => PARKED.some(p => path === p || path.startsWith(p + '/'));
