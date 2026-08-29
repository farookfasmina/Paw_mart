import React, { useState } from "react";

export default function VetChatModal({ isOpen, onClose }) {
  const [selectedVet, setSelectedVet] = useState(0);
  const [messages, setMessages] = useState([
    { sender: "vet", text: "Hello! I'm Dr. Sarah Jenkins, Licensed Veterinarian. How can I help your pet today?", time: "10:30 AM" }
  ]);
  const [inputMsg, setInputMsg] = useState("");

  const vets = [
    { name: "Dr. Sarah Jenkins", title: "DVM • Small Animal Specialist", status: "Online", image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=150&q=80" },
    { name: "Dr. Marcus Vance", title: "DVM • Canine & Feline Nutrition", status: "Online", image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80" },
    { name: "Dr. Elena Rostova", title: "DVM • Exotic Pets & Birds", status: "Busy", image: "https://images.unsplash.com/photo-1594824813566-78a9c39634e6?auto=format&fit=crop&w=150&q=80" },
  ];

  if (!isOpen) return null;

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const userText = inputMsg;
    setMessages((prev) => [...prev, { sender: "user", text: userText, time: "Just now" }]);
    setInputMsg("");

    // Simulate Vet Response
    setTimeout(() => {
      let vetReply = "Based on your description, I recommend choosing a grain-free, high-protein formula with probiotics for optimal digestive health!";
      if (userText.toLowerCase().includes("cat") || userText.toLowerCase().includes("kitten")) {
        vetReply = "For cats, ensure moisture-rich wet food and check for Taurine levels in their daily diet.";
      }
      setMessages((prev) => [...prev, { sender: "vet", text: vetReply, time: "Just now" }]);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden border border-gray-200 flex flex-col md:flex-row h-[560px]">
        {/* Left Vets List Sidebar */}
        <div className="w-full md:w-72 bg-gray-50 border-r border-gray-200 p-5 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-gray-200">
              <span className="text-xs font-bold text-amber uppercase tracking-wider">Proposal Smart Feature</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">Live Vet Chat</span>
            </div>
            <h3 className="font-bold text-black text-base mt-2">Partner Veterinarians</h3>
            <p className="text-xs text-gray-500 mb-4">Instant pre-purchase care advice</p>

            <div className="space-y-3">
              {vets.map((v, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedVet(idx)}
                  className={`p-3 rounded-2xl cursor-pointer border transition-all flex items-center gap-3 ${
                    selectedVet === idx ? "bg-black text-white border-black shadow-md" : "bg-white text-black border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  <img src={v.image} alt={v.name} className="w-10 h-10 rounded-full object-cover border border-white/50" />
                  <div className="overflow-hidden">
                    <h4 className="font-bold text-xs truncate">{v.name}</h4>
                    <p className={`text-[10px] truncate ${selectedVet === idx ? "text-gray-300" : "text-gray-500"}`}>{v.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200 text-xs text-amber-900">
            <span className="font-bold block mb-1">🏥 Emergency Care Notice:</span>
            For critical medical emergencies, please visit an offline vet clinic immediately.
          </div>
        </div>

        {/* Right Chat Area */}
        <div className="flex-1 flex flex-col justify-between bg-white">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div className="flex items-center gap-3">
              <img src={vets[selectedVet].image} alt="Selected Vet" className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500" />
              <div>
                <h4 className="font-bold text-black text-sm">{vets[selectedVet].name}</h4>
                <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Available for Instant Advice
                </span>
              </div>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 font-bold text-sm">
              ✕
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-5 overflow-y-auto space-y-3 bg-gray-50/30">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs sm:max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                    m.sender === "user"
                      ? "bg-[#F5A623] text-black font-medium rounded-br-xs shadow-sm"
                      : "bg-white text-navy border border-gray-200 rounded-bl-xs shadow-sm"
                  }`}
                >
                  <p>{m.text}</p>
                  <span className={`text-[10px] block mt-1 text-right ${m.sender === "user" ? "text-black/60" : "text-gray-400"}`}>
                    {m.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input Form */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-100 bg-white flex items-center gap-2">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="Ask Dr. Sarah about dietary needs, allergies..."
              className="flex-1 bg-gray-100 text-black text-xs px-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:border-amber"
            />
            <button
              type="submit"
              className="bg-black hover:bg-gray-800 text-white font-bold text-xs px-5 py-3 rounded-full transition-all shadow cursor-pointer"
            >
              Send Chat
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
