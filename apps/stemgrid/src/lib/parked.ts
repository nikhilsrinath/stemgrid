/* Pages that are kept in the code but switched off in the app for now (owner decision, 7 Dec 2026): the learner app is
   only the new StemGrid UI (/learn and what it links to). A parked page sends every visitor to /learn (src/proxy.ts),
   and links to it are hidden. To bring one back, take it out of this list. Nothing parked is deleted.
   - /projects: saved simulator builds
   - /course: the Quark kit parts course
   - /simulator (parked 15 Dec 2026): the 3D simulator, /simulator/<id> and /simulator?tutorial=... with it
   - /tinkerai: its tutorials only run inside the simulator, so it is parked while the simulator is (it was first
     parked on 7 Dec and switched back on 9 Dec 2026). Bring the two back together. */
export const PARKED: string[] = ['/projects', '/course', '/simulator', '/tinkerai'];

export const isParked = (path: string) => PARKED.some(p => path === p || path.startsWith(p + '/'));
