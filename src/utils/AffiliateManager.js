// Simple mapping for affiliate links/prices by slug

const mapping = {
  'nike-air-max': {
    amazon: { price: '₹9,999', url: 'https://amazon.example/nike-air-max?aff=trendybuyz' },
    flipkart: { price: '₹9,499', url: 'https://flipkart.example/nike-air-max?aff=trendybuyz' },
    myntra: { price: '₹9,799', url: 'https://myntra.example/nike-air-max?aff=trendybuyz' },
  },
  'us-polo-gaiman-sneakers': {
    flipkart: { price: '₹3,999', url: 'https://www.flipkart.com/u-s-polo-assn-gaiman-5-0-sneakers-men/p/itm739d6b9556a49?pid=SHOHBT3BRT24WCVN&lid=LSTSHOHBT3BRT24WCVN86DS5A&marketplace=FLIPKART&store=osp%2Fcil&srno=b_1_13&otracker=browse&fm=organic&iid=797e3592-ba06-43a2-8bd3-c673305d3477.SHOHBT3BRT24WCVN.SEARCH&ppt=browse&ppn=browse&ssid=4sasao4a2o0000001772594159266&ov_redirect=true' },
  },
  // more products can be added
};

const AffiliateManager = {
  getLinks(slug) {
    return mapping[slug] || {};
  },
};

export default AffiliateManager;
