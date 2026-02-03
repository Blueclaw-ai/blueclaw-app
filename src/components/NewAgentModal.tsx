'use client';
import React, { useState } from 'react';

export default function NewAgentModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [channels, setChannels] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [channelInput, setChannelInput] = useState('');

  if (!open) return null;

  function addSkill() {
    const v = skillInput.trim();
    if (v && !skills.includes(v)) {
      setSkills((s) => [...s, v]);
    }
    setSkillInput('');
  }

  function removeSkill(s: string) {
    setSkills((prev) => prev.filter((x) => x !== s));
  }

  function addChannel() {
    const v = channelInput.trim();
    if (v && !channels.includes(v)) {
      setChannels((c) => [...c, v]);
    }
    setChannelInput('');
  }

  function removeChannel(cn: string) {
    setChannels((prev) => prev.filter((x) => x !== cn));
  }

  function handleCreate() {
    // No submit logic per requirements. Show a small confirmation and close.
    alert('Create agent not implemented. Data preview:\n' + JSON.stringify({ name, description, skills, channels }, null, 2));
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div className="relative w-full max-w-2xl mx-4">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg font-semibold">Create new agent</div>
            <button className="text-sm text-muted" onClick={onClose}>Close</button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted block mb-1">Name</label>
              <input
                className="w-full rounded p-2 bg-transparent border border-white/6"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Agent name"
              />
            </div>

            <div>
              <label className="text-sm text-muted block mb-1">Description</label>
              <textarea
                className="w-full rounded p-2 bg-transparent border border-white/6"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short description"
                rows={3}
              />
            </div>

            <div>
              <label className="text-sm text-muted block mb-1">Skills (multi-select placeholder)</label>
              <div className="flex gap-2 mb-2">
                <input
                  className="flex-1 rounded p-2 bg-transparent border border-white/6"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  placeholder="Type skill and press Add"
                />
                <button className="px-3 py-1 rounded bg-primary-500 text-black" onClick={addSkill}>Add</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <div key={s} className="px-2 py-1 rounded bg-white/6 text-sm flex items-center gap-2">
                    <span>{s}</span>
                    <button className="text-xs" onClick={() => removeSkill(s)}>✕</button>
                  </div>
                ))}
                {skills.length === 0 && <div className="text-xs text-muted">No skills added yet</div>}
              </div>
            </div>

            <div>
              <label className="text-sm text-muted block mb-1">Channels (multi-select placeholder)</label>
              <div className="flex gap-2 mb-2">
                <input
                  className="flex-1 rounded p-2 bg-transparent border border-white/6"
                  value={channelInput}
                  onChange={(e) => setChannelInput(e.target.value)}
                  placeholder="Type channel and press Add"
                />
                <button className="px-3 py-1 rounded bg-primary-500 text-black" onClick={addChannel}>Add</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {channels.map((c) => (
                  <div key={c} className="px-2 py-1 rounded bg-white/6 text-sm flex items-center gap-2">
                    <span>{c}</span>
                    <button className="text-xs" onClick={() => removeChannel(c)}>✕</button>
                  </div>
                ))}
                {channels.length === 0 && <div className="text-xs text-muted">No channels added yet</div>}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button className="px-3 py-1 rounded bg-white/3 text-sm text-muted" onClick={onClose}>Cancel</button>
              <button className="px-4 py-2 rounded bg-primary-500 text-black" onClick={handleCreate}>Create agent</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
