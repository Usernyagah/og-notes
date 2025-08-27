import { useState } from "react";
import { ethers } from "ethers";
import OGNotesArtifact from "./OGNotesABI.json"; // full artifact JSON

declare global {
  interface Window {
    ethereum?: any;
  }
}

const CONTRACT_ADDRESS = "0x03C8bB4d93045d2b4302B54Ec8c02df07A49cCb1";

interface Note {
  id: number;
  owner: string;
  content: string;
  timestamp: number;
}

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState("");
  const [contract, setContract] = useState<ethers.Contract | null>(null);

  // Connect wallet and contract
  async function connectWallet() {
    if (!window.ethereum) return alert("Install MetaMask first!");

    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();

    const ogNotesContract = new ethers.Contract(
      CONTRACT_ADDRESS,
      OGNotesArtifact.abi,
      signer
    );

    setContract(ogNotesContract);

    // Fetch notes once on connect
    fetchNotes(ogNotesContract);
  }

  // Fetch notes
  async function fetchNotes(c?: ethers.Contract) {
    if (!window.ethereum) return;
    const ogNotes = c || contract;
    if (!ogNotes) return;

    const myNotes = await ogNotes.getMyNotes();
    setNotes(
      myNotes.map((n: any) => ({
        id: Number(n.id),
        owner: n.owner,
        content: n.content,
        timestamp: Number(n.timestamp),
      }))
    );
  }

  // Create a note
  async function createNote() {
    if (!newNote.trim() || !contract) return alert("Note cannot be empty!");
    const tx = await contract.createNote(newNote);
    await tx.wait();
    setNewNote("");
    fetchNotes(contract);
  }

  // Update note
  async function updateNote(id: number) {
    if (!contract) return;
    const updatedContent = prompt(
      "New content:",
      notes.find((n) => n.id === id)?.content
    );
    if (!updatedContent) return;

    const tx = await contract.updateNote(id, updatedContent);
    await tx.wait();
    fetchNotes(contract);
  }

  // Delete note
  async function deleteNote(id: number) {
    if (!contract) return;
    const tx = await contract.deleteNote(id);
    await tx.wait();
    fetchNotes(contract);
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">OG Notes (0G Testnet)</h1>

      {!contract && (
        <button
          onClick={connectWallet}
          className="w-full bg-blue-600 text-white py-3 rounded-lg mb-6 hover:bg-blue-700 transition"
        >
          Connect Wallet
        </button>
      )}

      {contract && (
        <>
          <div className="flex mb-6 gap-3">
            <input
              type="text"
              placeholder="Write a new note..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={createNote}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Add
            </button>
          </div>

          <ul className="space-y-4">
            {notes.map((note) => (
              <li
                key={note.id}
                className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition"
              >
                <p className="text-gray-800 mb-2">{note.content}</p>
                <small className="text-gray-500">
                  by {note.owner.slice(0, 6)}... at{" "}
                  {new Date(note.timestamp * 1000).toLocaleString()}
                </small>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => updateNote(note.id)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}












