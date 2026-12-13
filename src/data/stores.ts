export interface Store { name: string; keyType: string; search: string; logo?: string }
export const stores: Store[] = [
 {name:'Fanatical',keyType:'Steam Key',search:'https://www.fanatical.com/en/search?search=',logo:'/images/stores/fanatical.ico'},
 {name:'Steam',keyType:'Official Store',search:'https://store.steampowered.com/search/?term=',logo:'/images/stores/steam.ico'},
 {name:'CDKeys',keyType:'Steam Key',search:'https://www.cdkeys.com/catalogsearch/result/?q='},
 {name:'Epic Games',keyType:'Epic Key',search:'https://store.epicgames.com/en-US/browse?q=',logo:'/images/stores/epic.svg'},
];
export const consoleStores: Record<string, Pick<Store, 'name' | 'logo'>> = {
 'PlayStation': {name:'PlayStation Store',logo:'/images/stores/playstation.svg'},
 'Xbox': {name:'Xbox Store',logo:'/images/stores/xbox.ico'},
 'Nintendo Switch': {name:'Nintendo eShop',logo:'/images/stores/nintendo.ico'},
};
