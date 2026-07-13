import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setActiveConversation, sendMessage } from "../../features/chatSlice";
import Avatar from "../ui/Avatar";
import Icon from "../ui/Icon";

/**
 * ChatPanel — Messages tab from Stitch My Account page.
 * 3-column: conversation list | chat header | messages + input.
 */
export default function ChatPanel() {
  const dispatch = useDispatch();
  const { conversations, activeConversation, messages } = useSelector(
    (state) => state.chat
  );
  const [inputValue, setInputValue] = useState("");

  const activeConv = conversations.find((c) => c.id === activeConversation);
  const activeMessages = messages[activeConversation] || [];

  const handleSend = () => {
    if (!inputValue.trim()) return;
    dispatch(
      sendMessage({ conversationId: activeConversation, text: inputValue })
    );
    setInputValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bg-white rounded-xl listing-card-shadow border border-surface-container overflow-hidden min-h-[500px]">
      <div className="grid grid-cols-1 md:grid-cols-3 h-[500px]">
        {/* Conversation List */}
        <div className="border-r border-surface-container overflow-y-auto">
          <div className="p-[16px] font-bold text-on-surface border-b border-surface-container">
            Conversations
          </div>

          {conversations.map((conv) => (
            <div
              key={conv.id}
              className={`p-[16px] flex gap-[16px] cursor-pointer transition-colors ${
                conv.id === activeConversation
                  ? "bg-primary-fixed/30 border-l-4 border-primary"
                  : "hover:bg-surface-container-low border-b border-surface-container"
              }`}
              onClick={() => dispatch(setActiveConversation(conv.id))}
            >
              <Avatar src={conv.avatar} alt={conv.userName} size="md" className="w-12 h-12" />
              <div className="flex-1 overflow-hidden">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[14px]">{conv.userName}</span>
                  <span className="text-[10px] text-outline">{conv.timeAgo}</span>
                </div>
                <p
                  className={`text-[14px] leading-[20px] truncate ${
                    conv.unread
                      ? "text-on-surface font-semibold"
                      : "text-outline"
                  }`}
                >
                  {conv.lastMessage}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Chat Area */}
        <div className="md:col-span-2 flex flex-col">
          {/* Header */}
          {activeConv && (
            <div className="p-[16px] border-b border-surface-container flex items-center justify-between">
              <div className="flex items-center gap-[16px]">
                <Avatar src={activeConv.avatar} alt={activeConv.userName} />
                <div>
                  <h4 className="font-bold">{activeConv.userName}</h4>
                  {activeConv.isOnline && (
                    <span className="text-[10px] text-tertiary font-bold uppercase tracking-widest">
                      Online
                    </span>
                  )}
                </div>
              </div>
              <button className="text-primary hover:bg-primary/10 p-[8px] rounded-full transition-all cursor-pointer">
                <Icon name="more_vert" />
              </button>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 p-[32px] bg-surface-container-low/30 overflow-y-auto space-y-[16px]">
            {activeMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.senderId === "self" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`p-[16px] rounded-xl max-w-[70%] shadow-sm ${
                    msg.senderId === "self"
                      ? "bg-primary text-white rounded-tr-none"
                      : "bg-white text-on-surface rounded-tl-none border border-surface-container"
                  }`}
                >
                  <p className="text-[14px] leading-[20px]">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-[16px] border-t border-surface-container bg-white">
            <div className="flex items-center gap-[16px] bg-surface-container-low px-[16px] py-[8px] rounded-xl border border-outline-variant/30">
              <Icon
                name="attachment"
                className="text-outline cursor-pointer hover:text-primary"
              />
              <input
                className="bg-transparent border-none focus:ring-0 focus:outline-none flex-1 text-[16px] leading-[24px]"
                placeholder="Type a message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button
                className="bg-primary text-white p-[8px] rounded-lg hover:opacity-90 transition-all cursor-pointer"
                onClick={handleSend}
              >
                <Icon name="send" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
