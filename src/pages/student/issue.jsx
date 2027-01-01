import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  MapPin,
  CalendarDays,
  Clock3,
  Image as ImageIcon,
  Video,
  AlertCircle,
} from "lucide-react";

const statusStyles = {
  reported: "bg-blue-100 text-blue-700",
  being_reviewed: "bg-yellow-100 text-yellow-700",
  assigned: "bg-purple-100 text-purple-700",
  in_progress: "bg-indigo-100 text-indigo-700",
  resolved: "bg-green-100 text-green-700",
  reopened: "bg-orange-100 text-orange-700",
  closed: "bg-gray-100 text-gray-700",
  rejected: "bg-red-100 text-red-700",
};

const formatLabel = (value = "") =>
  value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Not available";

export const Issue = () => {
  const { issueId } = useParams();
  const [issue, setIssue] = useState(null);
  const [isCreator, setIsCreator] = useState(false);

  useEffect(() => {
    const fetchIssueDetails = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/v1/api/issue/get/${issueId}`,
          { withCredentials: true },
        );
        if (data.success) {
          setIssue(data.issue);
          setIsCreator(data.isCreatedByYou);
          toast.success("issue detail fetched!");
        }
      } catch (error) {
        console.log(error);
        toast.error("error while fetching issue detail", error);
      }
    };

    if (issueId) {
      fetchIssueDetails();
    }
  }, [issueId]);

  if (!issue) return <>Issue Details not fetched!</>;

  console.log(issue);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-6">
          <p className="mb-2 text-sm font-medium text-indigo-600">
            Campus Flow / Issue Details
          </p>

          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Issue Details
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View the details and current progress of this reported issue.
          </p>
        </div>

        {/* Main card */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* Issue heading */}
          <div className="border-b border-gray-100 p-5 sm:p-7">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                {formatLabel(issue.title)}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  statusStyles[issue.status] || "bg-gray-100 text-gray-700"
                }`}
              >
                {formatLabel(issue.status)}
              </span>
              {isCreator && (
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  <span className="mr-1">✓</span>
                  Created by you
                </span>
              )}
            </div>

            <h2 className="text-xl font-bold leading-snug text-gray-900 sm:text-2xl">
              {issue.title}
            </h2>

            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <MapPin size={17} className="text-indigo-500" />
                <span>{issue.location?.name || "Location unavailable"}</span>
              </div>

              <div className="flex items-center gap-2">
                <CalendarDays size={17} className="text-indigo-500" />
                <span>Reported: {formatDate(issue.createdAt)}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="border-b border-gray-100 p-5 sm:p-7">
            <h3 className="mb-3 text-lg font-semibold text-gray-900">
              Issue Description
            </h3>

            <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600 sm:text-base">
              {issue.description}
            </p>
          </div>

          {/* Media */}
          {issue.media?.length > 0 && (
            <div className="border-b border-gray-100 p-5 sm:p-7">
              <div className="mb-4 flex items-center gap-2">
                <ImageIcon size={19} className="text-indigo-600" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Attached Media
                </h3>
                <span className="text-sm text-gray-400">
                  ({issue.media.length})
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {issue.media.map((file, index) => (
                  <div
                    key={file.publicId || index}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
                  >
                    {file.type === "video" ? (
                      <video
                        src={file.url}
                        controls
                        className="aspect-video w-full object-cover"
                      />
                    ) : (
                      <a href={file.url} target="_blank" rel="noreferrer">
                        <img
                          src={file.url}
                          alt={`Issue attachment ${index + 1}`}
                          className="aspect-video w-full object-cover transition hover:opacity-90"
                        />
                      </a>
                    )}

                    <div className="flex items-center gap-2 px-3 py-2 text-xs text-gray-500">
                      {file.type === "video" ? (
                        <Video size={14} />
                      ) : (
                        <ImageIcon size={14} />
                      )}
                      {formatLabel(file.type)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reopen reason */}
          {issue.reopenReason && (
            <div className="border-b border-gray-100 p-5 sm:p-7">
              <div className="flex items-start gap-3 rounded-xl border border-orange-200 bg-orange-50 p-4">
                <AlertCircle
                  size={20}
                  className="mt-0.5 shrink-0 text-orange-600"
                />

                <div>
                  <h3 className="font-semibold text-orange-800">
                    Reason for Reopening
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-orange-700">
                    {issue.reopenReason}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Last updated */}
          <div className="flex flex-wrap items-center gap-2 bg-gray-50 px-5 py-4 text-xs text-gray-500 sm:px-7">
            <Clock3 size={15} />
            <span>Last updated: {formatDate(issue.updatedAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
