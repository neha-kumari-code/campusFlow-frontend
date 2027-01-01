import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Search,
  PlusCircle,
  MapPin,
  Tag,
  ImagePlus,
  X,
  FileVideo,
  FileImage,
  ThumbsUp,
  AlertCircle,
  LoaderCircle,
  Send,
} from "lucide-react";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true,
});

const MAX_FILES = 5;

export const ReportIssue = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [query, setQuery] = useState("");
  const [issues, setIssues] = useState([]);
  const [searching, setSearching] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [locationId, setLocationId] = useState("");
  const [locations, setLocations] = useState([]);

  const [media, setMedia] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  // Fetch available locations
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const { data } = await api.get("/v1/api/student/get-locations");
        console.log(data);
        if (data.success) setLocations(data.locations);
      } catch (error) {
        console.log(error);
        toast.error("Unable to load locations");
      }
    };

    fetchLocations();
  }, []);

  // Search existing issues
  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setIssues([]);
      return;
    }

    try {
      setSearching(true);

      const { data } = await api.get("/v1/api/issue/search", {
        params: { query: query.trim() },
      });

      if (data.success) {
        setIssues(data.issues);
      } else {
        toast.error(data.message || "Search failed");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to search issues");
    } finally {
      setSearching(false);
    }
  };

  // Add media files
  const handleMediaChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    const remaining = MAX_FILES - media.length;

    if (selectedFiles.length > remaining) {
      toast.error(`You can upload only ${MAX_FILES} files in total.`);
    }

    const validFiles = selectedFiles.filter((file) =>
      [
        "image/jpeg",
        "image/png",
        "image/webp",
        "video/mp4",
        "video/quicktime",
      ].includes(file.type),
    );

    if (validFiles.length !== selectedFiles.length) {
      toast.error("Only JPG, PNG, WEBP, MP4 and MOV files are allowed.");
    }

    setMedia((prev) => [...prev, ...validFiles.slice(0, remaining)]);

    e.target.value = "";
  };

  // Remove selected media
  const removeMedia = (index) => {
    setMedia((prev) => prev.filter((_, i) => i !== index));
  };

  // Create new issue
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !category || !locationId) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (media.length > MAX_FILES) {
      toast.error("Maximum 5 media files are allowed.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("description", description.trim());
    formData.append("category", category);
    formData.append("locationId", locationId);

    media.forEach((file) => {
      formData.append("media", file);
    });

    try {
      setSubmitting(true);

      const { data } = await api.post("/v1/api/issue/create", formData);

      if (data.success) {
        toast.success(data.message || "Issue reported successfully!");
        setTitle("");
        setDescription("");
        setCategory("");
        setLocationId("");
        setMedia([]);
      } else {
        toast.error(data.message || "Unable to report issue");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Page Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Campus Flow / Student Portal
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Report an Issue
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Help improve your campus by reporting problems or supporting issues
            that have already been reported.
          </p>
        </div>

        {/* Search Existing Issues */}
        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-5">
            <div className="flex items-center gap-2">
              <Search className="text-indigo-600" size={21} />
              <h2 className="text-lg font-bold text-slate-900">
                Already reported?
              </h2>
            </div>

            <p className="mt-1 text-sm text-slate-500">
              Search for an existing issue before creating a new one.
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by issue title or description..."
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
              />
            </div>

            <button
              type="submit"
              disabled={searching}
              className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {searching ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Search size={17} />
              )}
              Search
            </button>
          </form>

          {/* Search Results */}
          {issues.length > 0 && (
            <div className="mt-6 space-y-3">
              <p className="text-sm font-semibold text-slate-700">
                {issues.length} matching issue(s)
              </p>

              {issues.map((issue) => (
                <div
                  key={issue._id}
                  className="rounded-xl border border-slate-200 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/30"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-slate-900">
                        {issue.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                        {issue.description}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1">
                          <Tag size={13} />
                          {issue.category}
                        </span>

                        <span className="flex items-center gap-1">
                          <MapPin size={13} />
                          {issue.location?.name || "Campus location"}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate(`/issue/${issue._id}`)}
                      className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
                    >
                      👉
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {query.trim() && !searching && issues.length === 0 && (
            <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
              <AlertCircle size={18} />
              No matching issues found. You can report a new one below.
            </div>
          )}
        </section>

        {/* New Issue Form */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 bg-gradient-to-r from-indigo-50 to-white px-5 py-5 sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                <PlusCircle size={23} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">Report a New Issue</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Describe the problem so the concerned team can resolve it.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 p-5 sm:p-7">
            {/* Title */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Issue Title <span className="text-red-500">*</span>
              </label>

              <input
                required
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Water leakage in hostel bathroom"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
              />
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Description <span className="text-red-500">*</span>
              </label>

              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain the issue in detail..."
                className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
              />
            </div>

            {/* Category and Location */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Category <span className="text-red-500">*</span>
                </label>

                <select
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={`w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 ${
                    category ? "text-slate-700" : "text-slate-400"
                  }`}
                >
                  <option value="" disabled>
                    Select category
                  </option>
                  <option value="electricity">Electricity</option>
                  <option value="water">Water</option>
                  <option value="cleanliness">Cleanliness</option>
                  <option value="internet">Internet</option>
                  <option value="infrastructure">Infrastructure</option>
                  <option value="food">Food</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Location <span className="text-red-500">*</span>
                </label>

                <select
                  required
                  value={locationId}
                  onChange={(e) => setLocationId(e.target.value)}
                  className={`w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 ${
                    locationId ? "text-slate-700" : "text-slate-400"
                  }`}
                >
                  <option value="" disabled>
                    Select location
                  </option>
                  {locations.map((location) => (
                    <option key={location._id} value={location._id}>
                      {location.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Media Upload */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    Photos & Videos
                  </label>
                  <p className="mt-1 text-xs text-slate-500">
                    Optional · JPG, PNG, WEBP, MP4, MOV
                  </p>
                </div>

                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  {media.length}/{MAX_FILES}
                </span>
              </div>

              <div
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center transition hover:border-indigo-300 hover:bg-indigo-50/40"
              >
                <ImagePlus className="mx-auto text-indigo-500" size={30} />

                <p className="mt-3 text-sm font-semibold text-slate-700">
                  Click to upload photos or videos
                </p>

                <p className="mt-1 text-xs text-slate-400">Maximum 5 files</p>

                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime"
                  onChange={handleMediaChange}
                  disabled={media.length >= MAX_FILES}
                  className="hidden"
                />
              </div>

              {/* Selected Media */}
              {media.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                  {media.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                    >
                      {file.type.startsWith("image/") ? (
                        <img
                          src={URL.createObjectURL(file)}
                          alt={file.name}
                          className="h-28 w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-28 flex-col items-center justify-center gap-2">
                          <FileVideo size={28} className="text-indigo-500" />
                          <span className="max-w-full truncate px-2 text-xs text-slate-500">
                            {file.name}
                          </span>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => removeMedia(index)}
                        className="absolute right-2 top-2 rounded-full bg-slate-900/70 p-1.5 text-white hover:bg-red-600"
                        aria-label={`Remove ${file.name}`}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit */}
            <div className="border-t border-slate-100 pt-5">
              <button
                type="submit"
                disabled={submitting}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
                {submitting ? "Submitting..." : "Submit Issue"}
              </button>

              <p className="mt-3 text-center text-xs text-slate-400">
                Fields marked with * are required.
              </p>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};
