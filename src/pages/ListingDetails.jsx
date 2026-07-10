import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { db, auth } from "../config/firebase";
import {
  doc,
  getDoc,
  setDoc,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

export default function ListingDetail() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [showChat, setShowChat] = useState(false);
  const [buyerThreads, setBuyerThreads] = useState([]); // now stores {id, unreadForSeller, lastMessage}
  const [selectedBuyer, setSelectedBuyer] = useState(null);
  const [myThreadUnread, setMyThreadUnread] = useState(false); // buyer's own unread flag
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchListing = async () => {
      const docRef = doc(db, "listings", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setListing({ id: docSnap.id, ...docSnap.data() });
      }
    };
    fetchListing();
  }, [id]);

  const isOwner = listing && auth.currentUser?.uid === listing.sellerId;

  // SELLER: listen to all buyer threads (with unread status)
  useEffect(() => {
    if (!listing || !auth.currentUser || !isOwner) return;

    const unsub = onSnapshot(
      collection(db, "listings", id, "chats"),
      (snapshot) => {
        setBuyerThreads(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
    );
    return () => unsub();
  }, [listing, isOwner, id]);

  // BUYER: listen to their own thread doc (for unread flag)
  useEffect(() => {
    if (!listing || !auth.currentUser || isOwner) return;

    const threadRef = doc(db, "listings", id, "chats", auth.currentUser.uid);
    const unsub = onSnapshot(threadRef, (snap) => {
      if (snap.exists()) {
        setMyThreadUnread(!!snap.data().unreadForBuyer);
      }
    });
    return () => unsub();
  }, [listing, isOwner, id]);

  // Listen to messages — buyer's own thread, or seller's selected buyer thread
  useEffect(() => {
    const threadId = isOwner ? selectedBuyer : auth.currentUser?.uid;
    if (!threadId) {
      setMessages([]);
      return;
    }

    const q = query(
      collection(db, "listings", id, "chats", threadId, "messages"),
      orderBy("timestamp", "asc"),
    );
    const unsub = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [id, isOwner, selectedBuyer]);

  // Mark my own unread as read when I open the chat
  const markAsRead = async (threadId) => {
    if (!threadId || !listing) return;
    const field = isOwner ? "unreadForSeller" : "unreadForBuyer";
    await setDoc(
      doc(db, "listings", id, "chats", threadId),
      { [field]: false },
      { merge: true },
    );
  };

  const handleOpenChat = () => {
    const willShow = !showChat;
    setShowChat(willShow);
    if (willShow && auth.currentUser) {
      markAsRead(auth.currentUser.uid);
    }
  };

  const handleSelectBuyer = (buyerId) => {
    setSelectedBuyer(buyerId);
    markAsRead(buyerId);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!auth.currentUser) {
      alert("Please login to chat!");
      return;
    }
    if (text.trim() === "") return;

    const threadId = isOwner ? selectedBuyer : auth.currentUser.uid;
    if (!threadId) return;

    // Create/update the parent chat doc — set unread flag for the OTHER person
    await setDoc(
      doc(db, "listings", id, "chats", threadId),
      {
        buyerId: threadId,
        sellerId: listing.sellerId,
        lastMessage: text,
        updatedAt: serverTimestamp(),
        unreadForSeller: isOwner ? false : true,
        unreadForBuyer: isOwner ? true : false,
      },
      { merge: true },
    );

    await addDoc(
      collection(db, "listings", id, "chats", threadId, "messages"),
      {
        text,
        senderId: auth.currentUser.uid,
        senderEmail: auth.currentUser.email,
        timestamp: serverTimestamp(),
      },
    );

    setText("");
  };

  if (!listing) {
    return <p className="text-center mt-20 text-gray-400">Loading...</p>;
  }

  const images =
    listing.imageUrls?.length > 0 ? listing.imageUrls : [listing.imageUrl];

  return (
    <div className="min-h-screen bg-orange-50 p-4 md:p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* LEFT: Image Gallery */}
          <div className="p-6 border-r border-gray-100">
            <div className="w-full h-80 md:h-96 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden">
              <img
                src={
                  images[activeImage] ||
                  "https://via.placeholder.com/500x400?text=No+Image"
                }
                alt={listing.title}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto">
                {images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    onClick={() => setActiveImage(i)}
                    className={`w-16 h-16 object-cover rounded-lg cursor-pointer border-2 flex-shrink-0 ${
                      activeImage === i
                        ? "border-orange-500"
                        : "border-gray-200"
                    }`}
                    alt={`thumbnail-${i}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Details */}
          <div className="p-6 flex flex-col">
            <div className="flex gap-2 mb-3">
              <span className="inline-block text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                {listing.category}
              </span>
              {listing.condition && (
                <span className="inline-block text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full capitalize">
                  {listing.condition}
                </span>
              )}
              {listing.type === "rent" && (
                <span className="inline-block text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                  For Rent
                </span>
              )}
            </div>

            <h1 className="text-2xl font-bold text-gray-800">
              {listing.title}
            </h1>

            <p className="text-orange-600 font-extrabold text-3xl mt-3">
              ₹{listing.price?.toLocaleString("en-IN")}
              {listing.type === "rent" && (
                <span className="text-base font-medium text-gray-500">
                  {" "}
                  /day
                </span>
              )}
            </p>

            {listing.description && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-1">
                  Description
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {listing.description}
                </p>
              </div>
            )}

            <div className="mt-4 space-y-1 text-sm text-gray-500">
              <p>📍 {listing.hostelBlock}</p>
              <p>👤 Posted by: {listing.sellerEmail}</p>
            </div>

            <div className="mt-auto pt-6">
              {!isOwner && (
                <>
                  <button
                    onClick={handleOpenChat}
                    className="w-full relative bg-orange-500 text-white p-3 rounded-lg font-semibold hover:bg-orange-600"
                  >
                    {showChat ? "Hide Chat" : "💬 Interested? Chat with Seller"}
                    {myThreadUnread && !showChat && (
                      <span className="absolute top-2 right-3 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
                    )}
                  </button>

                  {showChat && (
                    <ChatBox
                      messages={messages}
                      text={text}
                      setText={setText}
                      handleSend={handleSend}
                      currentUserId={auth.currentUser?.uid}
                    />
                  )}
                </>
              )}

              {isOwner && (
                <div>
                  <h3 className="font-semibold mb-2 text-sm">
                    Buyers who messaged you:
                  </h3>
                  {buyerThreads.length === 0 && (
                    <p className="text-sm text-gray-400">No messages yet.</p>
                  )}
                  <div className="flex gap-2 flex-wrap mb-4">
                    {buyerThreads.map((thread) => (
                      <button
                        key={thread.id}
                        onClick={() => handleSelectBuyer(thread.id)}
                        className={`relative px-3 py-1 rounded-full text-sm border ${
                          selectedBuyer === thread.id
                            ? "bg-orange-500 text-white"
                            : "bg-white text-gray-600"
                        }`}
                      >
                        Buyer #{thread.id.slice(0, 6)}
                        {thread.unreadForSeller && (
                          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
                        )}
                      </button>
                    ))}
                  </div>

                  {selectedBuyer && (
                    <ChatBox
                      messages={messages}
                      text={text}
                      setText={setText}
                      handleSend={handleSend}
                      currentUserId={auth.currentUser?.uid}
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function formatTime(timestamp) {
  if (!timestamp?.toDate) return "";
  return timestamp.toDate().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ChatBox({ messages, text, setText, handleSend, currentUserId }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  return (
    <div className="mt-4 border rounded-xl bg-gray-50 flex flex-col h-80">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && (
          <p className="text-center text-gray-400 text-sm mt-10">
            No messages yet. Start the conversation!
          </p>
        )}
        {messages.map((msg, i) => {
          const isMine = msg.senderId === currentUserId;
          const showLabel =
            i === 0 || messages[i - 1].senderId !== msg.senderId;

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isMine ? "items-end" : "items-start"}`}
            >
              {showLabel && (
                <span className="text-xs text-gray-400 mb-1 px-1">
                  {isMine ? "You" : msg.senderEmail?.split("@")[0]}
                </span>
              )}
              <div
                className={`px-3 py-2 rounded-2xl max-w-[75%] text-sm shadow-sm ${
                  isMine
                    ? "bg-orange-500 text-white rounded-br-sm"
                    : "bg-white border rounded-bl-sm"
                }`}
              >
                <p>{msg.text}</p>
                <p
                  className={`text-[10px] mt-1 text-right ${isMine ? "text-orange-100" : "text-gray-400"}`}
                >
                  {formatTime(msg.timestamp)}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSend} className="flex gap-2 p-3 border-t bg-white">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <button
          disabled={text.trim() === ""}
          className="bg-orange-500 text-white px-5 py-2 rounded-full font-semibold text-sm hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Send
        </button>
      </form>
    </div>
  );
}
