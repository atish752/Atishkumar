"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Save, LogOut, Plus, Trash2 } from "lucide-react";
import ImageCropper from "@/components/ImageCropper";

export default function AdminDashboard() {
    const router = useRouter();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [activeTab, setActiveTab] = useState("profile");

    // Cropper state
    const [cropperOpen, setCropperOpen] = useState(false);
    const [cropperImage, setCropperImage] = useState<string>("");
    const [cropperAspect, setCropperAspect] = useState<number>(3 / 4);
    const [cropperTarget, setCropperTarget] = useState<{ section: string; index: number | null; field: string }>({
        section: "",
        index: null,
        field: "",
    });

    useEffect(() => {
        if (localStorage.getItem("isAdmin") !== "true") {
            router.push("/admin/login");
            return;
        }
        fetch("/api/content")
            .then((res) => res.json())
            .then((d) => {
                setData(d);
                setLoading(false);
            });
    }, [router]);

    const handleSave = async () => {
        setSaving(true);
        await fetch("/api/content", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        // Also update localStorage name for Loader
        if (data.profile?.name) {
            localStorage.setItem("portfolioName", data.profile.name.toUpperCase());
        }
        setSaving(false);
        alert("Changes saved successfully!");
    };

    const handleLogout = () => {
        localStorage.removeItem("isAdmin");
        router.push("/");
    };

    const updateField = (section: string, field: string, value: any) => {
        setData((prev: any) => ({
            ...prev,
            [section]: { ...prev[section], [field]: value },
        }));
    };

    const updateItemField = (section: string, index: number, field: string, value: any) => {
        setData((prev: any) => {
            const items = [...prev[section]];
            items[index] = { ...items[index], [field]: value };
            return { ...prev, [section]: items };
        });
    };

    const updateItemFieldNested = (section: string, nestedKey: string, index: number, field: string, value: any) => {
        setData((prev: any) => {
            const parent = { ...prev[section] };
            const items = [...parent[nestedKey]];
            items[index] = { ...items[index], [field]: value };
            parent[nestedKey] = items;
            return { ...prev, [section]: parent };
        });
    };

    const addItem = (section: string, template: any) => {
        setData((prev: any) => ({
            ...prev,
            [section]: [...prev[section], template],
        }));
    };

    const addItemNested = (section: string, nestedKey: string, template: any) => {
        setData((prev: any) => {
            const parent = { ...prev[section] };
            const items = [...parent[nestedKey], template];
            parent[nestedKey] = items;
            return { ...prev, [section]: parent };
        });
    };

    const removeItem = (section: string, index: number) => {
        setData((prev: any) => {
            const items = [...prev[section]];
            items.splice(index, 1);
            return { ...prev, [section]: items };
        });
    };

    const removeItemNested = (section: string, nestedKey: string, index: number) => {
        setData((prev: any) => {
            const parent = { ...prev[section] };
            const items = [...parent[nestedKey]];
            items.splice(index, 1);
            parent[nestedKey] = items;
            return { ...prev, [section]: parent };
        });
    };

    // Opens the cropper modal
    const openCropper = (file: File, aspect: number, section: string, index: number | null, field: string) => {
        const reader = new FileReader();
        reader.onload = () => {
            setCropperImage(reader.result as string);
            setCropperAspect(aspect);
            setCropperTarget({ section, index, field });
            setCropperOpen(true);
        };
        reader.readAsDataURL(file);
    };

    // After cropping, upload the blob
    const handleCroppedUpload = async (blob: Blob) => {
        setCropperOpen(false);
        const formData = new FormData();
        formData.append("file", blob, "cropped.jpg");

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });
            const result = await res.json();

            if (result.success) {
                const { section, index, field } = cropperTarget;
                if (index === null) {
                    updateField(section, field, result.url);
                } else {
                    updateItemField(section, index, field, result.url);
                }
            } else {
                alert("Upload failed");
            }
        } catch (error) {
            console.error("Upload error", error);
            alert("Upload error");
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center text-white">Loading Dashboard...</div>;

    return (
        <div className="min-h-screen bg-black text-white p-6 relative z-10">
            {/* Image Cropper Modal */}
            {cropperOpen && (
                <ImageCropper
                    imageSrc={cropperImage}
                    aspect={cropperAspect}
                    onCropComplete={handleCroppedUpload}
                    onCancel={() => setCropperOpen(false)}
                />
            )}

            <div className="max-w-7xl mx-auto">
                <header className="flex justify-between items-center mb-10 pb-6 border-b border-gray-800">
                    <h1 className="text-3xl font-bold text-gradient">Admin Dashboard</h1>
                    <div className="flex gap-4">
                        <button
                            onClick={handleSave}
                            disabled={saving}
                            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-bold transition-all disabled:opacity-50"
                        >
                            <Save className="w-4 h-4" /> {saving ? "Saving..." : "Save Changes"}
                        </button>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg font-bold transition-all"
                        >
                            <LogOut className="w-4 h-4" /> Logout
                        </button>
                    </div>
                </header>

                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar Navigation */}
                    <nav className="w-full md:w-64 flex-shrink-0 space-y-2">
                        {["profile", "about", "education", "experience", "skills", "projects", "hobbies"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`w-full text-left px-4 py-3 rounded-lg capitalize transition-colors ${activeTab === tab ? "bg-cyan-900/50 text-cyan-400 border border-cyan-500/50" : "hover:bg-gray-900 text-gray-400"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>

                    {/* Main Content Area */}
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex-1 space-y-6 pb-24"
                    >
                        {/* PROFILE SECTION */}
                        {activeTab === "profile" && (
                            <div className="space-y-6">
                                <div className="glass-panel p-6">
                                    <h2 className="text-xl font-bold mb-4 text-cyan-400">Profile Information</h2>
                                    <div className="grid gap-4">
                                        <div>
                                            <label className="block text-sm text-gray-500 mb-1">Name</label>
                                            <input
                                                className="w-full bg-black/50 border border-gray-800 rounded p-2"
                                                value={data.profile.name}
                                                onChange={(e) => updateField("profile", "name", e.target.value)}
                                            />
                                            <p className="text-xs text-gray-600 mt-1">This name appears everywhere: loader, hero, and website title.</p>
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-500 mb-1">Title</label>
                                            <input
                                                className="w-full bg-black/50 border border-gray-800 rounded p-2"
                                                value={data.profile.title}
                                                onChange={(e) => updateField("profile", "title", e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-500 mb-1">Bio (Hero Section)</label>
                                            <textarea
                                                className="w-full bg-black/50 border border-gray-800 rounded p-2 h-24"
                                                value={data.profile.bio}
                                                onChange={(e) => updateField("profile", "bio", e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-500 mb-1">Profile Photo <span className="text-cyan-400">(3:4 Ratio)</span></label>
                                            <div className="flex items-center gap-4">
                                                {data.profile.photoUrl && (
                                                    <img src={data.profile.photoUrl} alt="Profile" className="w-16 h-20 rounded object-cover border border-gray-700" style={{ aspectRatio: "3/4" }} />
                                                )}
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0];
                                                        if (file) openCropper(file, 3 / 4, "profile", null, "photoUrl");
                                                        e.target.value = "";
                                                    }}
                                                    className="block w-full text-sm text-gray-500
                                                      file:mr-4 file:py-2 file:px-4
                                                      file:rounded-full file:border-0
                                                      file:text-sm file:font-semibold
                                                      file:bg-cyan-900/20 file:text-cyan-400
                                                      hover:file:bg-cyan-900/40"
                                                />
                                            </div>
                                            <p className="text-xs text-gray-600 mt-1">Image will be cropped to 3:4 portrait ratio.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ABOUT SECTION */}
                        {activeTab === "about" && (
                            <div className="space-y-6">
                                <div className="glass-panel p-6">
                                    <h2 className="text-xl font-bold mb-4 text-cyan-400">About Section</h2>
                                    <div>
                                        <label className="block text-sm text-gray-500 mb-1">Section Title</label>
                                        <input
                                            className="w-full bg-black/50 border border-gray-800 rounded p-2 mb-4"
                                            value={data.about.title}
                                            onChange={(e) => updateField("about", "title", e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-gray-500 mb-1">Description</label>
                                        <textarea
                                            className="w-full bg-black/50 border border-gray-800 rounded p-2 h-40"
                                            value={data.about.description}
                                            onChange={(e) => updateField("about", "description", e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* EDUCATION SECTION */}
                        {activeTab === "education" && (
                            <div className="space-y-4">
                                {data.education.map((edu: any, index: number) => (
                                    <div key={index} className="glass-panel p-6 relative group">
                                        <button
                                            onClick={() => removeItem("education", index)}
                                            className="absolute top-4 right-4 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                        <div className="grid gap-4 pr-8">
                                            <input
                                                className="w-full bg-black/50 border border-gray-800 rounded p-2 font-bold"
                                                value={edu.degree}
                                                onChange={(e) => updateItemField("education", index, "degree", e.target.value)}
                                                placeholder="Degree"
                                            />
                                            <div className="grid grid-cols-2 gap-4">
                                                <input
                                                    className="bg-black/50 border border-gray-800 rounded p-2"
                                                    value={edu.institution}
                                                    onChange={(e) => updateItemField("education", index, "institution", e.target.value)}
                                                    placeholder="Institution"
                                                />
                                                <input
                                                    className="bg-black/50 border border-gray-800 rounded p-2"
                                                    value={edu.year}
                                                    onChange={(e) => updateItemField("education", index, "year", e.target.value)}
                                                    placeholder="Year"
                                                />
                                            </div>
                                            <input
                                                className="bg-black/50 border border-gray-800 rounded p-2 text-cyan-400"
                                                value={edu.grade}
                                                onChange={(e) => updateItemField("education", index, "grade", e.target.value)}
                                                placeholder="Grade/CGPA"
                                            />
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => addItem("education", { degree: "New Degree", institution: "Institution", year: "2024", grade: "Grade" })}
                                    className="w-full p-4 border-2 border-dashed border-gray-800 rounded-xl hover:border-cyan-500/50 text-gray-500 hover:text-cyan-400 transition-all flex items-center justify-center gap-2"
                                >
                                    <Plus className="w-5 h-5" /> Add Education
                                </button>
                            </div>
                        )}

                        {/* EXPERIENCE SECTION */}
                        {activeTab === "experience" && (
                            <div className="space-y-4">
                                {data.experience.map((exp: any, index: number) => (
                                    <div key={index} className="glass-panel p-6 relative group">
                                        <button
                                            onClick={() => removeItem("experience", index)}
                                            className="absolute top-4 right-4 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                        <div className="grid gap-4 pr-8">
                                            <input
                                                className="w-full bg-black/50 border border-gray-800 rounded p-2 font-bold"
                                                value={exp.role}
                                                onChange={(e) => updateItemField("experience", index, "role", e.target.value)}
                                                placeholder="Role"
                                            />
                                            <div className="grid grid-cols-2 gap-4">
                                                <input
                                                    className="bg-black/50 border border-gray-800 rounded p-2"
                                                    value={exp.company}
                                                    onChange={(e) => updateItemField("experience", index, "company", e.target.value)}
                                                    placeholder="Company"
                                                />
                                                <input
                                                    className="bg-black/50 border border-gray-800 rounded p-2"
                                                    value={exp.period}
                                                    onChange={(e) => updateItemField("experience", index, "period", e.target.value)}
                                                    placeholder="Period"
                                                />
                                            </div>
                                            <textarea
                                                className="bg-black/50 border border-gray-800 rounded p-2 h-24"
                                                value={exp.desc.join("\n")}
                                                onChange={(e) => updateItemField("experience", index, "desc", e.target.value.split("\n"))}
                                                placeholder="Description (one point per line)"
                                            />
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => addItem("experience", { role: "New Role", company: "Company", period: "2024", desc: ["Description point 1"] })}
                                    className="w-full p-4 border-2 border-dashed border-gray-800 rounded-xl hover:border-cyan-500/50 text-gray-500 hover:text-cyan-400 transition-all flex items-center justify-center gap-2"
                                >
                                    <Plus className="w-5 h-5" /> Add Experience
                                </button>
                            </div>
                        )}

                        {/* SKILLS SECTION */}
                        {activeTab === "skills" && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {data.skills.map((skill: any, index: number) => (
                                    <div key={index} className="glass-panel p-4 flex items-center gap-4 relative group">
                                        <button
                                            onClick={() => removeItem("skills", index)}
                                            className="absolute top-2 right-2 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        <input
                                            className="bg-black/50 border border-gray-800 rounded p-2 flex-1"
                                            value={skill.name}
                                            onChange={(e) => updateItemField("skills", index, "name", e.target.value)}
                                            placeholder="Skill Name"
                                        />
                                        <input
                                            className="bg-black/50 border border-gray-800 rounded p-2 w-1/3"
                                            value={skill.icon}
                                            onChange={(e) => updateItemField("skills", index, "icon", e.target.value)}
                                            placeholder="Icon Name"
                                        />
                                    </div>
                                ))}
                                <button
                                    onClick={() => addItem("skills", { name: "New Skill", icon: "Code" })}
                                    className="p-4 border-2 border-dashed border-gray-800 rounded-xl hover:border-cyan-500/50 text-gray-500 hover:text-cyan-400 transition-all flex items-center justify-center gap-2"
                                >
                                    <Plus className="w-5 h-5" /> Add Skill
                                </button>
                            </div>
                        )}

                        {/* PROJECTS SECTION */}
                        {activeTab === "projects" && (
                            <div className="space-y-6">
                                {data.projects.map((project: any, index: number) => (
                                    <div key={index} className="glass-panel p-6 relative group">
                                        <button
                                            onClick={() => removeItem("projects", index)}
                                            className="absolute top-4 right-4 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                        <div className="grid gap-4 pr-8">
                                            <input
                                                className="w-full bg-black/50 border border-gray-800 rounded p-2 font-bold text-xl"
                                                value={project.title}
                                                onChange={(e) => updateItemField("projects", index, "title", e.target.value)}
                                                placeholder="Project Title"
                                            />
                                            <input
                                                className="w-full bg-black/50 border border-gray-800 rounded p-2 text-cyan-400"
                                                value={project.category}
                                                onChange={(e) => updateItemField("projects", index, "category", e.target.value)}
                                                placeholder="Category (e.g. Web App)"
                                            />
                                            <textarea
                                                className="w-full bg-black/50 border border-gray-800 rounded p-2 h-24"
                                                value={project.description}
                                                onChange={(e) => updateItemField("projects", index, "description", e.target.value)}
                                                placeholder="Description"
                                            />
                                            <div>
                                                <label className="block text-sm text-gray-500 mb-1">Project Image <span className="text-cyan-400">(1:1 Square)</span></label>
                                                <div className="flex items-center gap-4">
                                                    {project.photoUrl && (
                                                        <img src={project.photoUrl} alt="Project" className="w-16 h-16 rounded object-cover border border-gray-700" />
                                                    )}
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={(e) => {
                                                            const file = e.target.files?.[0];
                                                            if (file) openCropper(file, 1, "projects", index, "photoUrl");
                                                            e.target.value = "";
                                                        }}
                                                        className="block w-full text-sm text-gray-500
                                                          file:mr-4 file:py-2 file:px-4
                                                          file:rounded-full file:border-0
                                                          file:text-sm file:font-semibold
                                                          file:bg-cyan-900/20 file:text-cyan-400
                                                          hover:file:bg-cyan-900/40"
                                                    />
                                                </div>
                                                <p className="text-xs text-gray-600 mt-1">Image will be cropped to 1:1 square ratio.</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => addItem("projects", { title: "New Project", category: "Web App", description: "Description", photoUrl: "" })}
                                    className="w-full p-4 border-2 border-dashed border-gray-800 rounded-xl hover:border-cyan-500/50 text-gray-500 hover:text-cyan-400 transition-all flex items-center justify-center gap-2"
                                >
                                    <Plus className="w-5 h-5" /> Add Project
                                </button>
                            </div>
                        )}

                        {/* HOBBIES SECTION */}
                        {activeTab === "hobbies" && (
                            <div className="space-y-6">
                                <div className="glass-panel p-6 mb-6">
                                    <label className="block text-sm text-gray-500 mb-1">Section Title</label>
                                    <input
                                        className="w-full bg-black/50 border border-gray-800 rounded p-2"
                                        value={data.hobbies.title}
                                        onChange={(e) => updateField("hobbies", "title", e.target.value)}
                                    />
                                </div>

                                {data.hobbies.items.map((hobby: any, index: number) => (
                                    <div key={index} className="glass-panel p-6 relative group">
                                        <button
                                            onClick={() => removeItemNested("hobbies", "items", index)}
                                            className="absolute top-4 right-4 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                        <div className="grid gap-4 pr-8">
                                            <input
                                                className="w-full bg-black/50 border border-gray-800 rounded p-2 font-bold"
                                                value={hobby.title}
                                                onChange={(e) => updateItemFieldNested("hobbies", "items", index, "title", e.target.value)}
                                                placeholder="Hobby Title"
                                            />
                                            <input
                                                className="w-full bg-black/50 border border-gray-800 rounded p-2"
                                                value={hobby.subtitle}
                                                onChange={(e) => updateItemFieldNested("hobbies", "items", index, "subtitle", e.target.value)}
                                                placeholder="Subtitle"
                                            />
                                            <textarea
                                                className="w-full bg-black/50 border border-gray-800 rounded p-2 h-20"
                                                value={hobby.quote}
                                                onChange={(e) => updateItemFieldNested("hobbies", "items", index, "quote", e.target.value)}
                                                placeholder="Quote"
                                            />
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => addItemNested("hobbies", "items", { title: "New Hobby", subtitle: "Subtitle", quote: "Quote" })}
                                    className="w-full p-4 border-2 border-dashed border-gray-800 rounded-xl hover:border-cyan-500/50 text-gray-500 hover:text-cyan-400 transition-all flex items-center justify-center gap-2"
                                >
                                    <Plus className="w-5 h-5" /> Add Hobby
                                </button>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
