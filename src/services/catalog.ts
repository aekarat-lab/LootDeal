import { games } from '../data/games';
import { upcomingGames, newsItems } from '../data/discovery';
// Replace these methods with API calls returning these normalized domain types.
export const catalogService = {
 async home() { return { featured:games.slice(0,1).concat([games[2],games[3],games[5]]), popular:games.slice(0,5), deals:games.slice(5,9) }; },
 async upcoming() { return upcomingGames; },
 async news() { return [...newsItems].sort((a,b)=>b.date.localeCompare(a.date)); },
};
