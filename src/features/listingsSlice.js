import { createSlice } from "@reduxjs/toolkit";

/**
 * Listings Slice
 * Manages product listings, trending items, and user's own listings.
 * Mock data matches the Stitch desktop screens.
 */

/** @type {Array<import('./types').Listing>} */
const mockTrending = [
  {
    id: "1",
    title: "MacBook Air M2 (8/256GB)",
    price: 799,
    currency: "$",
    distance: "0.5 km",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXb-0Vxj7XSxhQo1n5hq8sAEV1uJg7uVnj0dZtRwMuuoRHgOBkqcg34pbgfXhuNFczqWbQU2i_4ola64nFHHxI7h1y78lpCLBDs-a-fleHAOVoGFbIpJVSMSTFN8rkStv5g8Vd6QBVINg5mpQlZ-30MXDFTToohVWmblgn-x-Vd5zMogjoVqUnm-QqFzhNZHuKKin0XNOzqD9kQXoKt2EJWY9S56ElfS89njpaCUBQce9B_ECDr2cpzM7Qmp1v5P7jf194hf0brAY",
    sellerName: "Alex R.",
    sellerDept: "Engineering",
    sellerAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQu-k-ZI9Fe-LcCjW9sv-NTOcn1PA2eFFPcM5yRA4HtDi9QD1FJN4l0C_rpt4TsIriVLSyECBcBIFetWHAQGsQ2SpCDk4c2IwfcKjBNRdRGGBuzhAK5VhHpWM5E51FafOWnNdzvtgnBFsbNA97NsqLEnyRILc1YWTxTU7nbgK3N6Bt1H4tuXBGs6zbrpBW3kaDqliXACl2xBXLZxn8WT-UWdF0vaMZ67HDx0KVwUToNEyaSkGTGbEW0e5CQGI7PD3X8F3SnlEHo00",
    category: "Electronics",
    isFeatured: true,
    isFavorite: true,
  },
  {
    id: "2",
    title: "Calculus: Early Transcendentals",
    price: 45,
    currency: "$",
    distance: "1.2 km",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpKW-PX50flXQwVS5B35wPKHeGQhyTFjCcv56IfHTZMT4WRlfz_lQeE62vIC0wUAHX53nKEvsZI25LJsTmM_H9FO7ic1Uq1fMMGS7lJseoRRfJ4rHzdNCnr8yaVwdz0YMfvkWwZA3jql-VOsBPkHnzks9my2nWgDMeAEfXrylkxl8E5qf1OWTFsuiDu1i8BzFjrYuVy85tARuRM4a2GiQVIZ8fbU8ZRSB6bdv15VKULQ_7QqWugAzHNnT8GcBpjhuiTriD358ryJU",
    sellerName: "Maya K.",
    sellerDept: "Physics",
    sellerAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEJqX-0-8ikaqaT35wFxzFWRA4DJITO78ZpIyUbaT6kP4nMKs57rYlRWtyc5TxJkejsb8TsFl6CAoL1uXNP3yN2HEnyL0iqLw-uyB9f9r3X-2PJuzXxEWtdKuJVBNz_VwI2JnGgL3HYTTKGPC-1kwrZD9yj1xWPTjK4y3Ju4RHeC4_9ZZaf25Rqa8a-TIWleo7FOart3NvaDWjDqH3nrzPzeF24QzaPTLlylVsY7MZ87RXG05TBHAVxGMFJB5zNtLPfjIN-D7aR24",
    category: "Textbooks",
    isFeatured: false,
    isFavorite: false,
  },
  {
    id: "3",
    title: "Giant Talon 2 - XL Frame",
    price: 320,
    currency: "$",
    distance: "0.2 km",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjhHe-5Ormm6spLZgplSEnQRqkxdZp1dpWEpVayAR-iiNOa6SGe8GlX3iV1Aa91BnZ3zOJiSc7gNq6DgLYM5OIuc5hnPAmeAi8keHMBRCtsXnbGomUuBYMh9ADb7IQn8_3e0quvq3cL8E-_KoFrGX6Y4AL16Gc8EqI1ysxc9dhMiNgqq3h-31RA8nD9Tlf8LlTIl-p9kJ3aQQx-T-9UoTIf7LXgsrFp1-1-H-v8m6ENIJQRjHDnQ_mOlvhOKEj8NKJ5L0VOmNAoZ4",
    sellerName: "Jordan P.",
    sellerDept: "Sports Sci",
    sellerAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBl47a2QZ97rrNvjLopeLth1gIFwQQDUlEsZmlkWFfvBYVaEZQCl7A9UyNihMHKANK5g9h-nmMWTSwtA4IvMh5MD74hdAungsw5hYXScWN4JXFHxjI4lDPWZmoZYLO_i2EEBnzaUEFlfqwwwskU1SWH_YBLyBCLnTzEJsOsHYT_KGQ3DRDmsdwRv1bOY8J4sT0XJTJ-O7UfcbtyAaUj_x6IsINxINjtezfLVTvwE460cO9GRDjl3gT5eL4lJa9zIfWCmopmnUVy110",
    category: "Cycles",
    isFeatured: false,
    isFavorite: false,
  },
  {
    id: "4",
    title: "Sony WH-1000XM4 (Used 3mo)",
    price: 180,
    currency: "$",
    distance: "2.5 km",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_FkdKaQLd9jdcZPhdZt-B4XwH1ZWUBdgRgz2e0s-jMfPLnLeyjoJQgCNt93UYBidWbRFbEFpLdYP7FIZscdptdu3wwF7BZYnafctdacHaO6OHkWVe2aHn4TULfSPTaV9VzvYI_ozREE9-lK0PahD_Jv8_nC9ezR9X69nyWsL9fZh3Y7b1k4rVo-RGfm9fFGgD2hnNMBqkLa0k_zbCbbgEHanPvtywabVXqwelncambyUbTOfbRhVgWMZ1VR_Jd4th4Y1P0bpSI_Q",
    sellerName: "Sam L.",
    sellerDept: "Digital Arts",
    sellerAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtCuPVdtI3gNIYUhMnAN_pGUnipVW7a9LNsAhJGiUpsTZ2OgHRa1avbQ0ZHRsarOzrSZycCWt1aK97CCBpp1WWTTcBhnyx3QUrdquUnOrRiQwbaMsrW91QKAsZoTJsXgT8ZsYVeONTF2NPcNfLUcurdufh_dDJiHO3G2iSp4sHYT4eBCU0ueb47xcjl3gmFGdlqvQ-Ex5b1IcJiwZW4cgSfkwGeJWIg2ayY8XMpKsWT1NJcRCzmkkK4AVbU4QTTPStbVpZpDPIszs",
    category: "Electronics",
    isFeatured: false,
    isFavorite: false,
  },
];

const mockSearchResults = [
  {
    id: "s1",
    title: "Organic Chemistry, 9th Edition - McMurry",
    price: 45,
    currency: "$",
    location: "Engineering Quad (0.2 mi)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCalLA4AfNwzkAcDN1gKPHQ-DA4AxSQ3420FW55MCuuFCZ_9RrPgBnWtPOnDz7IBrIAPfDmKT7GNqZGecj5exSxVHP_BonU61Pg4qnoa_3jjeeLUjz8aKV0Mi3DbJiMvHFnNj2x1CCFZowXHIH78_L3V23N78hzKIcbGg2xBQ7iYN9CqmahJzRHP-ekgIxbtNGs_bpgv0AjvogNA9o0MSACGyg6l58E5k41ndYPpsZArHoUgfFxlUaSISaeRuCqI0DOwmzwc8Zb-78",
    sellerName: "Alex P.",
    sellerAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWhnCWltqT69Ysg7vIoelN10LkkfxJLk5dbC1EP6YlJjlcqU9ru47W09Da4MWw--mPogsR6TLCIMO2ZhW5YcdgWueaLb7seZCXVUbE2BfArY9yfZqw1c_ZMNFJwrOH2jmzbBFozEZKHViSSeKNmvxNu75duw_iATNblo9cwa1vM6F3T_SI33V97StRlOx2AgC_qOyY8bi93WFBngkYrPc_6Ekk6kKUByhCn_FcKjAdsTDunR7LJS9H7X-Xbv4P7pirotBdqTQNLks",
    timeAgo: "2h ago",
    badge: "Urgent",
    isVerified: false,
  },
  {
    id: "s2",
    title: "Lab Coat & Safety Goggles Combo",
    price: 20,
    currency: "$",
    location: "South Hall Dorms (0.8 mi)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC26fSuOruRwge87TtQIYxX-LnNJ4maqQvQrGoYz7nS788UG54ne2U9b74kZAqVLInuKtzh4af63SQdK16nXYmITj6q5RCSc-hTQBMYgXLWBafNjn_OuIOy6tfKkFIxUoxJr4iJmFWYIGeYTGKLNh0fTRKh1TuMSQUxMSv6WZXaBWjnjYU4zn4a1muzWihFFZLM5kzidlQRAith4iabUfWq_F_H6Owr-VczoQ-BRz5CyoUjhpsfMvBsduoNCzuWIOyyc8bYxQN6NfQ",
    sellerName: "Marcus J.",
    sellerAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjfwGZo3Xff22KaglqKU2aqCyqwp4XdoPK379ElpANcOnJXP72tsjM3gtcoD0bOEpWtij7pfpG1_jVDSpbtvXuW2jSmgESgqdjznpPW-RkrQVisa5WSAyce2lred8FSmfoTeLgd0FD4cjJb-alXWT-XCg7Y5FLEnkDNTjHMIA9FigY5wL8FDVzZyD25C5ZGXD-eTPaoeYN88WgPXgn_-vPRaABJ9gu_8deo3scYRUHGFxMsvRNvcWCOHaj1tlHbYe3PRm2oj3_818",
    timeAgo: "5h ago",
    badge: null,
    isVerified: false,
  },
  {
    id: "s3",
    title: "Ultimate O-Chem Study Pack (A+ Notes)",
    price: 15,
    currency: "$",
    location: "Main Library (0.1 mi)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuIVBOkyc5l6h1pMj0OyM0K5Ri-6W1DSfmmnVFDB5t7meA0Hifb9oe9pvIc65pnsjSjO7u71t5MHINrVbmAwzItpNd-sbXL8EM8bVpVWseU3U0PLDb9o8sN6jpKpczrNA7NL-CP8l6WlOM61YdEF3oYZvrGgbUfkUBuEWOu7ZJFC8LE8rjkP2pb6VGD_o-rP2mJxRA_tZ-RtsmbRct1sXq366tofdFbmWp4AzueMOyj-46KdhV8ARLTqklVpIGYNqyDU3KlxRqu90",
    sellerName: "Sarah W.",
    sellerAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfohXCZa_hrusIX1fmfaHQMSH3m1OK_AI4jxxRac4PjSpqPlKpN3Eue5xWs6cKEAuDgk3-fV4H18bjf-NBZ8K5MYJEBJOOgpu5XxJTkgvhplRclMCnLF1m9H6m4uOCBW3d5kWRREL1c26XtA80iTnizuBXRS_Se2wH6uZlg6XYpRgUQeoSW4O_OUL_S9P1c0bvt5pGeGfGhAOL2hJgD0xLVnsZYb90hJLrf6LfTgvzCVH5BHy59cBiALtzWg740fCeJ4P9AK482Ms",
    timeAgo: "10m ago",
    badge: "Verified Seller",
    isVerified: true,
  },
  {
    id: "s4",
    title: "Molecular Model Kit - Never Used",
    price: 35,
    currency: "$",
    location: "West Campus Commons (1.2 mi)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfD-IKfzYWthk0V0jSzNqV5yjlzD6jRDV0dEBOYOgfacaMh4nOAOVJtDDDbt3UO_q1rSVA3ekEVYJeBq47Xh5GtUJPvBCCeDSyj5_A6fT_vHlNii02GAvHzLabwLBMWigKeuI-tOGbqIt6Cc6BecTm-J_JWHBJo-siCvzZA9xvrorw2aW_H9ODVWOcx6a1n4cey_ajEaK48fb-ef9rR33os3nZ3D9xYXpyRrIzwkZ7W393uj2pLiMjdSuWT7N3oUZV8yMnfAtNpv0",
    sellerName: "David K.",
    sellerInitials: "DK",
    sellerAvatar: null,
    timeAgo: "1d ago",
    badge: null,
    isVerified: false,
  },
];

const mockUserListings = [
  {
    id: "u1",
    title: "MacBook Pro M2 - Like New",
    price: 1200,
    currency: "$",
    category: "Electronics",
    views: 142,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJzWz2Lw7DZiS4mgiaGCtVfr5dIxse1lg8X4lRwSLT7WVJK9BLZy23n3xIcZHIVOWlvM322heqCQpuCeGvRkndG2lbKf3Cs8qCx-L5zVbk2wFZuZP-VCnZ2HlTVCJf2Wpb8sCVab262KMWQ3JgkonbTQV7nCI1mQv-vCm5mPU8xnJ7rUEkoE12GTRFQzWl-pT0JITprJ7eR3QfBvylolNLVIQ3-ZR4RxhXIrBSAw-n36EzR7qa0j91vipBjfflJeRuhmgy4a7uDws",
    status: "active",
  },
  {
    id: "u2",
    title: "Economics Textbooks Bundle",
    price: 85,
    currency: "$",
    category: "Textbooks",
    views: 89,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-03IgcU59zUfyyYGSDKaHDyKfNwuxRefEDUcuvX3AJj0R_tbrr0Zaf_m83fnXPC1-q7yAaCetGRKHIBFCnjIHH3jQ6fMtQ3XyGushTcS8y7hy8Z65zMCnLOxotCRDehN7JTxronAYIybUdfWIUvHq5KbMcaJwRSrkzQl5ocETycaMXzB5Svs8oDDOxBgl08Z-dgYoGHt2lePhcXvcWx1KUVwfLfdUxMCGhQU2y695YA0gVUvs92raoNPWBTQ00Sl-w7v6C-SQbkI",
    status: "active",
  },
  {
    id: "u3",
    title: "LED Desk Lamp with USB",
    price: 25,
    currency: "$",
    category: "Dorm Decor",
    views: 24,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIG6WCmP33i_eonIKPBt5DSBKtUk3QddI5dobLuB17NHgjyuVbUcoarTT8TJvhmGY0Tqh_hUvBh-vo7CXCUIVRCgZn5DO8j2rTeF7PABqC1Poyy-EkqWCYF9GG6Mpz7ebqjsFN8p9iyUKsPWfsIC7GUjLD8i80TqW7XGJUVycX8iYZ0o3ysMJPNtFUAYIVxmHiNB5YzvubTrvsm4P-uqFqsxYse872IMqM8vHi4kaerjLjYLNwxAs5eBEjva61H9Jovibvl7WFfmA",
    status: "active",
  },
];

const mockSoldItems = [
  {
    id: "sold1",
    title: "Fender Acoustic Guitar",
    price: 150,
    currency: "$",
    soldDate: "Sold Oct 12",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSaN-6daB2l2gdUzJLoUOpqzMzjV9gLx4SJ2hpHxjjQ1VkgTzJw0qr2rVkgS5K2cUv2SPb9kj3Dkhbse7ScSBmclrSaCn1lQnIQjqrpaYyF-EoSHJKa3Xua9mgKkI8NPoX6exVLRW16tfcUPdWx2Kvpx42UE_P42TQ99L2s9w9e4WpiVJLOpyD0HmFVWOsGBv_G22MITJN2fnNm2KI4lT_G5FLYGGlpLOXBgHAZLLE_61lwcYwGodOBt0vxyaOXEIFEzMaC7sS2s8",
  },
  {
    id: "sold2",
    title: "Sony WH-1000XM4",
    price: 210,
    currency: "$",
    soldDate: "Sold Sep 28",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvTdANyBZYPqb0tVGeyXRKL8OBgfI0AGzdIcLRAY0-smrH7Hl2fXd0fi22sRkqOsPADN2bhSy4-486zgoQnteVAknbBY_CFd9HtvoyHcvECFwCbYg-3LF3yml9Fzw7vDAfC0pZTH9cDYVQeMQ8AsNV3tvbz64ZxNjK8acwqceButteLH8HcJDeKz3Kl6JUBufP37-Pzd0P7wlK-6dY5JLhQWTsXlduuMvyMiNjtVljXdVZfY9GNvzKO5xBJNIv8riSGrEPwr8liV8",
  },
];

const initialState = {
  items: [],
  trending: mockTrending,
  searchResults: mockSearchResults,
  userListings: mockUserListings,
  soldItems: mockSoldItems,
  selectedListing: null,
  loading: false,
  error: null,
};

const listingsSlice = createSlice({
  name: "listings",
  initialState,
  reducers: {
    setListings(state, action) {
      state.items = action.payload;
    },
    setTrending(state, action) {
      state.trending = action.payload;
    },
    setSearchResults(state, action) {
      state.searchResults = action.payload;
    },
    setSelectedListing(state, action) {
      state.selectedListing = action.payload;
    },
    toggleFavorite(state, action) {
      const id = action.payload;
      const item = state.trending.find((i) => i.id === id);
      if (item) item.isFavorite = !item.isFavorite;
    },
    addListing(state, action) {
      state.userListings.unshift(action.payload);
    },
    removeListing(state, action) {
      state.userListings = state.userListings.filter(
        (i) => i.id !== action.payload
      );
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
  },
});

export const {
  setListings,
  setTrending,
  setSearchResults,
  setSelectedListing,
  toggleFavorite,
  addListing,
  removeListing,
  setLoading: setListingsLoading,
} = listingsSlice.actions;
export default listingsSlice.reducer;
