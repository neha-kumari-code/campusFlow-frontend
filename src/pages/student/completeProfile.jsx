import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  UserRound,
  GraduationCap,
  Building2,
  CalendarDays,
  Phone,
  Hash,
  Camera,
  ArrowLeft,
  Upload,
} from "lucide-react";
import toast from "react-hot-toast";
const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true,
});

export const CompleteProfile = () => {
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState(null);
  const [imgfile, setImgFile] = useState(null);
  const handleImgChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImgFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const getHostelsApi = async () => {
    try {
      const res = await api.get("/v1/api/get-hostels");
      setHostels(res.data.hostels);
    } catch (error) {
      console.log(error);
    }
  };
  const getDepartmentsApi = async () => {
    try {
      const res = await api.get("/v1/api/get-departments");
      setDepartments(res.data.departments);
    } catch (error) {
      console.log(error);
    }
  };
  const [hostels, setHostels] = useState([]);
  const [departments, setDepartments] = useState([]);
  useEffect(() => {
    const getAllHostelsAndDepartments = async () => {
      await getHostelsApi();
      await getDepartmentsApi();
    };
    getAllHostelsAndDepartments();
  }, []);

  const [roll, setRoll] = useState("");
  const [branch, setBranch] = useState("");
  const [hostel, setHostel] = useState("");
  const [year, setYear] = useState("");
  const [contact, setContact] = useState("");
  const [gender, setGender] = useState("");

  const completeProfileHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("rollNumber", roll);
    formData.append("branch", branch);
    formData.append("hostel", hostel);
    formData.append("year", year);
    formData.append("contact", contact);
    formData.append("gender", gender);
    if (imgfile) {
      console.log("img file:", imgfile);
      formData.append("profileImg", imgfile);
    }
    try {
      const res = await api.post("/v1/api/student/profile/complete", formData);
      if (res.status === 201 && res.data.success) {
        toast.success(res.data.message);
        navigate("/student/dashboard");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "something went wrong");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
              <GraduationCap size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Campus Flow</h2>
              <p className="text-xs text-slate-500">Student Portal</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold text-indigo-600">
                STUDENT REGISTRATION
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Complete your profile
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                Just a few more details! Complete your student information to
                get started with Campus Flow.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700 sm:self-auto">
              <span className="h-2 w-2 rounded-full bg-indigo-500" />
              Profile setup
            </div>
          </div>
        </div>

        {/* Main Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Card Header */}
          <div className="border-b border-slate-100 bg-gradient-to-r from-indigo-50 to-white px-6 py-6 sm:px-9">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                <UserRound size={22} />
              </div>
              <div>
                <h2 className="font-bold text-slate-800">
                  Student Information
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Enter your details accurately.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={completeProfileHandler}
            className="space-y-8 p-6 sm:p-9"
          >
            {/* Profile Picture */}
            <section>
              <div className="mb-4">
                <h3 className="text-sm font-bold text-slate-800">
                  Profile Picture
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Upload a clear picture of yourself.
                </p>
              </div>

              <div className="flex flex-col items-center gap-5 rounded-xl border border-dashed border-indigo-200 bg-indigo-50/40 p-5 sm:flex-row sm:items-center">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-white shadow-md ring-1 ring-indigo-100">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Camera size={32} className="text-indigo-300" />
                  )}
                </div>

                <div className="text-center sm:text-left">
                  <label
                    htmlFor="img"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                  >
                    <Upload size={16} />
                    Choose Photo
                  </label>

                  <input
                    id="img"
                    name="profileImg"
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handleImgChange}
                    className="hidden"
                  />

                  <p className="mt-2 text-xs text-slate-500">
                    JPG or PNG · Recommended square image
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {imgfile ? imgfile.name : "No image selected"}
                  </p>
                </div>
              </div>
            </section>

            <div className="border-t border-slate-100" />

            {/* Academic Information */}
            <section>
              <div className="mb-5">
                <h3 className="text-sm font-bold text-slate-800">
                  Academic Information
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Provide your college and academic details.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Roll Number */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Roll Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Hash
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      size={18}
                    />
                    <input
                      required
                      type="text"
                      name="rollNumber"
                      value={roll}
                      onChange={(e) => setRoll(e.target.value)}
                      placeholder="Enter your roll number"
                      className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                    />
                  </div>
                </div>

                {/* Branch */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Department / Branch <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <GraduationCap
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      size={18}
                    />
                    <select
                      required
                      name="branch"
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className={`w-full appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm outline-none transition hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 ${
                        branch ? "text-slate-700" : "text-slate-400"
                      }`}
                    >
                      <option value="" disabled>
                        Select your branch
                      </option>
                      {departments.map((d) => (
                        <option key={d._id} value={d._id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Hostel */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Hostel <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      size={18}
                    />
                    <select
                      required
                      name="hostel"
                      value={hostel}
                      onChange={(e) => setHostel(e.target.value)}
                      className={`w-full appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm outline-none transition hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 ${
                        hostel ? "text-slate-700" : "text-slate-400"
                      }`}
                    >
                      <option value="" disabled>
                        Select your hostel
                      </option>
                      {hostels.map((h) => (
                        <option key={h._id} value={h._id}>
                          {h.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Year */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Academic Year <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <CalendarDays
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      size={18}
                    />
                    <select
                      required
                      name="year"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      className={`w-full appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm outline-none transition hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 ${
                        year ? "text-slate-700" : "text-slate-400"
                      }`}
                    >
                      <option value="" disabled>
                        Select your year
                      </option>
                      <option value="1">1st Year</option>
                      <option value="2">2nd Year</option>
                      <option value="3">3rd Year</option>
                      <option value="4">4th Year</option>
                    </select>
                  </div>
                </div>
              </div>
            </section>

            <div className="border-t border-slate-100" />

            {/* Personal Information */}
            <section>
              <div className="mb-5">
                <h3 className="text-sm font-bold text-slate-800">
                  Personal Information
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Your contact and basic personal details.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Gender */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Gender <span className="text-red-500">*</span>
                  </label>

                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    required
                    className={`w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 ${
                      gender ? "text-gray-800" : "text-gray-400"
                    }`}
                  >
                    <option value="" disabled>
                      Select your gender
                    </option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>

                {/* Contact */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Contact Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      size={18}
                    />
                    <input
                      required
                      type="tel"
                      name="contact"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Footer */}
            <div className="border-t border-slate-100 pt-6">
              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-100 transition hover:-translate-y-0.5 hover:bg-indigo-700 active:translate-y-0"
              >
                Complete Profile
                <UserRound size={18} />
              </button>

              <p className="mt-4 text-center text-xs text-slate-400">
                Your information is securely associated with your Campus Flow
                account.
              </p>
            </div>
          </form>
        </div>

        <p className="mt-7 text-center text-xs text-slate-400">
          © 2026 Campus Flow · NIT Patna
        </p>
      </div>
    </div>
  );
};
