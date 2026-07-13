import { createSlice } from "@reduxjs/toolkit";

/**
 * Chat Slice
 * Manages conversations, messages, and unread indicators.
 * Mock data matches the My Account → Messages tab from Stitch.
 */

const mockConversations = [
  {
    id: "c1",
    userName: "Sarah Jenkins",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFHJHhTCrd0UCauqaRCkY1p_7mPORPJ0q852Dx0RjLpTZU5iOf6UUnDzPJPwj06cFBhAlyOh_UoSPwcmeyYFLjQ9WFyHdY-DMBdlKf3DI5PikgUbf7jOJKK5KFfbcH71VgJ98mDZIQcfbAsDCoUTCEetQNyUelFZoZVfJLe93uq0Q74WOchfCyOcLRRp-iIgfC6R3vj9gvt_m652KE2-qz2C8LytcePfZ6kL0pSE9COuvUtfPtLiKT6DMZ7GkfcZGEYqyI70hXHgw",
    lastMessage: "Is the MacBook still available?",
    timeAgo: "10m ago",
    isActive: true,
    isOnline: true,
    unread: true,
  },
  {
    id: "c2",
    userName: "Liam Wilson",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLytI67iRpNBK6DTposdE08NLE0meLohHf1LrhoZ5OX6jUlBF6qodSFPvpCypMry8_no9XlgBGbAvH0aqxq1PzT3DTjqwikauRwlaThayV5NyJSwaxO10VK_lL7OYHZaJ7GSIUOdCnT-tfB1mPHQacz-yETUaJL-wymPTQ8E4aC1bXj6dmdIPDoHmcCiYmgPYPul-5PVlW-Dd_Eai7lps0E7DzAJNwdNys8sRmkLIeCCgea4s5ZZz9uQt1gv-7RoifHlBQCV4uqaM",
    lastMessage: "Can you do $20 for the lamp?",
    timeAgo: "2h ago",
    isActive: false,
    isOnline: false,
    unread: false,
  },
];

const mockMessages = {
  c1: [
    {
      id: "m1",
      senderId: "other",
      text: "Hi Arjun! I saw your post for the MacBook Pro. Is it still available for pick up today?",
    },
    {
      id: "m2",
      senderId: "self",
      text: "Yes, it is! I'll be at the library until 5 PM if you want to check it out.",
    },
    {
      id: "m3",
      senderId: "other",
      text: "Is the MacBook still available?",
    },
  ],
  c2: [],
};

const initialState = {
  conversations: mockConversations,
  activeConversation: "c1",
  messages: mockMessages,
  unreadCount: 3,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setActiveConversation(state, action) {
      state.activeConversation = action.payload;
      // Mark as read
      const conv = state.conversations.find((c) => c.id === action.payload);
      if (conv) conv.unread = false;
    },
    sendMessage(state, action) {
      const { conversationId, text } = action.payload;
      if (!state.messages[conversationId]) {
        state.messages[conversationId] = [];
      }
      state.messages[conversationId].push({
        id: `m_${Date.now()}`,
        senderId: "self",
        text,
      });
      // Update last message
      const conv = state.conversations.find((c) => c.id === conversationId);
      if (conv) {
        conv.lastMessage = text;
        conv.timeAgo = "Just now";
      }
    },
    setUnreadCount(state, action) {
      state.unreadCount = action.payload;
    },
  },
});

export const { setActiveConversation, sendMessage, setUnreadCount } =
  chatSlice.actions;
export default chatSlice.reducer;
