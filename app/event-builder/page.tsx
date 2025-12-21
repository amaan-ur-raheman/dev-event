"use client";

import { useState } from "react";

const EventBuilder = () => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        overview: "",
        venue: "",
        location: "",
        date: "",
        time: "",
        mode: "offline",
        audience: "",
        organizer: "",
        agenda: [""],
        tags: [""],
    });
    const [image, setImage] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleArrayChange = (index: number, value: string, field: "agenda" | "tags") => {
        const updated = [...formData[field]];
        updated[index] = value;
        setFormData({ ...formData, [field]: updated });
    };

    const addArrayItem = (field: "agenda" | "tags") => {
        setFormData({ ...formData, [field]: [...formData[field], ""] });
    };

    const removeArrayItem = (index: number, field: "agenda" | "tags") => {
        const updated = formData[field].filter((_, i) => i !== index);
        setFormData({ ...formData, [field]: updated });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!image) return alert("Please select an image");

        setLoading(true);
        const form = new FormData();
        
        Object.entries(formData).forEach(([key, value]) => {
            if (key === "agenda" || key === "tags") {
                form.append(key, JSON.stringify(value.filter(item => item.trim())));
            } else {
                form.append(key, value);
            }
        });
        form.append("image", image);

        try {
            const res = await fetch("/api/events", { method: "POST", body: form });
            const data = await res.json();
            
            if (res.ok) {
                alert("Event created successfully!");
                window.location.href = "/";
            } else {
                alert(data.message || "Failed to create event");
            }
        } catch (error) {
            alert("Error creating event");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Create Event</h1>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md h-24"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Overview</label>
                    <textarea
                        name="overview"
                        value={formData.overview}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md h-20"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImage(e.target.files?.[0] || null)}
                        className="w-full p-2 border rounded-md"
                        required
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Venue</label>
                        <input
                            type="text"
                            name="venue"
                            value={formData.venue}
                            onChange={handleInputChange}
                            className="w-full p-2 border rounded-md"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Location</label>
                        <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleInputChange}
                            className="w-full p-2 border rounded-md"
                            required
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Date</label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleInputChange}
                            className="w-full p-2 border rounded-md"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Time</label>
                        <input
                            type="time"
                            name="time"
                            value={formData.time}
                            onChange={handleInputChange}
                            className="w-full p-2 border rounded-md"
                            required
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Mode</label>
                        <select
                            name="mode"
                            value={formData.mode}
                            onChange={handleInputChange}
                            className="w-full p-2 border rounded-md"
                            required
                        >
                            <option value="offline">Offline</option>
                            <option value="online">Online</option>
                            <option value="hybrid">Hybrid</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Audience</label>
                        <input
                            type="text"
                            name="audience"
                            value={formData.audience}
                            onChange={handleInputChange}
                            className="w-full p-2 border rounded-md"
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Organizer</label>
                    <input
                        type="text"
                        name="organizer"
                        value={formData.organizer}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Agenda</label>
                    {formData.agenda.map((item, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                            <input
                                type="text"
                                value={item}
                                onChange={(e) => handleArrayChange(index, e.target.value, "agenda")}
                                className="flex-1 p-2 border rounded-md"
                                placeholder="Agenda item"
                            />
                            <button
                                type="button"
                                onClick={() => removeArrayItem(index, "agenda")}
                                className="px-3 py-2 bg-red-500 text-white rounded-md"
                            >
                                ×
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={() => addArrayItem("agenda")}
                        className="px-4 py-2 bg-blue-500 text-white rounded-md"
                    >
                        Add Agenda Item
                    </button>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Tags</label>
                    {formData.tags.map((tag, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                            <input
                                type="text"
                                value={tag}
                                onChange={(e) => handleArrayChange(index, e.target.value, "tags")}
                                className="flex-1 p-2 border rounded-md"
                                placeholder="Tag"
                            />
                            <button
                                type="button"
                                onClick={() => removeArrayItem(index, "tags")}
                                className="px-3 py-2 bg-red-500 text-white rounded-md"
                            >
                                ×
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={() => addArrayItem("tags")}
                        className="px-4 py-2 bg-blue-500 text-white rounded-md"
                    >
                        Add Tag
                    </button>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-green-600 text-white rounded-md font-medium disabled:opacity-50"
                >
                    {loading ? "Creating..." : "Create Event"}
                </button>
            </form>
        </div>
    );
};

export default EventBuilder;
