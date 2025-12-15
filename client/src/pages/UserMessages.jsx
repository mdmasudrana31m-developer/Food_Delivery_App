import React, { useEffect, useState } from "react";
import axios from "axios";
import { io as ioClient } from "socket.io-client";

const UserMessages = () => {
  const [messages, setMessages] = useState([]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const fetchMessages = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/messages/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(res.data);
    } catch (err) {
      console.error(
        "Fetch messages failed",
        err.response || err.message || err
      );
      alert(err.response?.data?.message || "Failed to load messages");
    }
  };

  useEffect(() => {
    const load = async () => {
      await fetchMessages();

      // After loading, if there are any replied messages, mark them as read
      try {
        const res = await axios.get("http://localhost:8000/api/messages/my", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const msgs = res.data || [];
        const hasReplied = msgs.some((m) => m.status === "replied");
        if (hasReplied) {
          await axios.put(
            "http://localhost:8000/api/messages/mark-read",
            {},
            { headers: { Authorization: `Bearer ${token}` } }
          );
          // notify other parts (Navber) to clear badge immediately
          try {
            window.dispatchEvent(new Event("messagesRead"));
          } catch (evErr) {
            // ignore
          }
          // refresh local messages to reflect status change
          await fetchMessages();
        }
      } catch (err) {
        // ignore mark-read failures; fetchMessages already handled errors above
      }
    };

    load();
  }, []);

  // Real-time: listen for admin replies and update messages immediately
  useEffect(() => {
    if (!token) return;
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!user?.id) return;

    const socket = ioClient("http://localhost:8000");
    socket.emit("register", { userId: user.id });

    socket.on("messageReplied", async (msg) => {
      try {
        // refresh message list so reply appears immediately
        const res = await axios.get("http://localhost:8000/api/messages/my", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMessages(res.data || []);

        // since user is on the messages page and saw the reply, mark replied messages as read
        try {
          await axios.put(
            "http://localhost:8000/api/messages/mark-read",
            {},
            { headers: { Authorization: `Bearer ${token}` } }
          );
          try {
            window.dispatchEvent(new Event("messagesRead"));
          } catch (e) {
            // ignore
          }
        } catch (err) {
          // non-fatal: log and continue
          console.error(
            "mark-read failed after messageReplied",
            err?.response || err?.message || err
          );
        }
      } catch (err) {
        console.error(
          "Failed to refresh messages on messageReplied",
          err?.response || err?.message || err
        );
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [token]);

  const sendMessage = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        "http://localhost:8000/api/messages",
        { subject, message },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (err) {
      console.error("Send message failed", err.response || err.message || err);
      alert(err.response?.data?.message || "Failed to send message");
      setLoading(false);
      return;
    }

    setSubject("");
    setMessage("");
    setLoading(false);
    fetchMessages();
  };

  return (
    <div className="min-h-screen p-8 text-white bg-[#1a120b]">
      <h2 className="text-3xl font-bold mb-6 text-amber-400">Contact Admin</h2>

      {/* Send Message */}
      <form
        onSubmit={sendMessage}
        className="bg-[#3a2b2b]/60 p-6 rounded-xl mb-10"
      >
        <input
          type="text"
          placeholder="Subject"
          className="w-full mb-3 p-3 rounded bg-[#2a1e14]"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        />

        <textarea
          placeholder="Write your message..."
          className="w-full mb-3 p-3 rounded bg-[#2a1e14]"
          rows="4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button
          disabled={loading}
          className="bg-amber-500 text-black px-6 py-2 rounded font-bold"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>

      {/* Message History */}
      <h3 className="text-xl mb-4 text-amber-300">My Messages</h3>

      {messages.length === 0 ? (
        <p className="text-amber-400">No messages yet</p>
      ) : (
        messages.map((msg) => (
          <div key={msg._id} className="bg-[#2a1e14] p-4 rounded-lg mb-4">
            <p className="font-bold text-amber-400">{msg.subject}</p>
            <p className="text-sm mt-1">{msg.message}</p>

            {msg.reply && (
              <div className="mt-3 border-l-4 border-green-500 pl-3">
                <p className="text-green-400 font-semibold">Admin Reply</p>
                <p>{msg.reply}</p>
              </div>
            )}

            <p className="text-xs text-amber-500 mt-2">Status: {msg.status}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default UserMessages;
