import { useState } from "react";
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

export const CompleteProfile = () => {
  const [imagePreview, setImagePreview] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <button className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600">
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
            <UserRound size={25} />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Complete Your Profile
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
            Welcome to Campus Flow! Please provide your academic and personal
            details to get started.
          </p>
        </div>

        {/* Form Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-8">
            <h2 className="text-lg font-semibold text-slate-800">
              Student Information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Fields marked with * are mandatory.
            </p>
          </div>

          <div className="space-y-7 px-5 py-7 sm:px-8">
            {/* Profile Image */}
            <div>
              <label className="mb-3 block text-sm font-semibold text-slate-700">
                Profile Picture *
              </label>

              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-slate-300 bg-slate-50">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Camera size={30} className="text-slate-400" />
                  )}
                </div>

                <div>
                  <label
                    htmlFor="img"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50"
                  >
                    <Upload size={16} />
                    Upload Photo
                  </label>

                  <input
                    type="file"
                    id="img"
                    name="img"
                    accept="image/*"
                    className="hidden"
                  />

                  <p className="mt-2 text-xs text-slate-400">
                    JPG, PNG or WEBP. Recommended square image.
                  </p>
                </div>
              </div>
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
                    type="text"
                    name="rollNumber"
                    placeholder="Enter your roll number"
                    className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              {/* Branch */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Branch <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <GraduationCap
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={18}
                  />
                  <select
                    name="branch"
                    defaultValue=""
                    className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm text-slate-600 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  >
                    <option value="" disabled>
                      Select your branch
                    </option>
                    <option value="CSE">Computer Science Engineering</option>
                    <option value="ECE">Electronics and Communication</option>
                    <option value="EE">Electrical Engineering</option>
                    <option value="ME">Mechanical Engineering</option>
                    <option value="CE">Civil Engineering</option>
                    <option value="Other">Other</option>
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
                    name="hostel"
                    defaultValue=""
                    className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm text-slate-600 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  >
                    <option value="" disabled>
                      Select your hostel
                    </option>
                    <option value="Hostel 1">Hostel 1</option>
                    <option value="Hostel 2">Hostel 2</option>
                    <option value="Hostel 3">Hostel 3</option>
                    <option value="Hostel 4">Hostel 4</option>
                    <option value="Hostel 5">Hostel 5</option>
                    <option value="Other">Other</option>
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
                    name="year"
                    defaultValue=""
                    className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm text-slate-600 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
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

              {/* Contact */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Contact Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={18}
                  />
                  <input
                    type="tel"
                    name="contact"
                    placeholder="Enter your 10-digit mobile number"
                    className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="border-t border-slate-100 pt-6">
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.99]"
              >
                Complete Profile
                <UserRound size={18} />
              </button>

              <p className="mt-3 text-center text-xs text-slate-400">
                Your information will be used to manage your campus account.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Campus Flow · NIT Patna
        </p>
      </div>
    </div>
  );
};
