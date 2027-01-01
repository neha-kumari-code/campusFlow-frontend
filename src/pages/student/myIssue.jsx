import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import axios from "axios";
import {
  Plus,
  MapPin,
  CalendarDays,
  ArrowRight,
  ClipboardList,
  Loader2,
  AlertCircle,
  FileText,
  Clock3,
  CheckCircle2,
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
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Date unavailable";

export const MyIssues = () => {
  const navigate = useNavigate();

  const [issues, setIssues] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [totalIssueCnt, setTotalIssueCnt] = useState(0);
  const [statusCnt, setStatusCnt] = useState({
    reportedCnt: 0,
    inProgressCnt: 0,
    resolvedCnt: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getAllIssues = async () => {
      try {
        setLoading(true);

        const { data } = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/v1/api/issue/list-my-issues`,
          {
            params: {
              page,
            },
            withCredentials: true,
          },
        );

        if (data.success) {
          setIssues((prev) =>
            page === 1 ? data.issues : [...prev, ...data.issues],
          );

          setTotalIssueCnt(data.totalIssues);
          setHasMore(data.hasMore);
          setStatusCnt(data.cnts);
        }
      } catch (error) {
        console.error(error);
        toast.error(
          error?.response?.data?.message || "Error while fetching your issues",
        );
      } finally {
        setLoading(false);
      }
    };

    getAllIssues();
  }, [page]);

  const handleLoadMore = () => {
    if (hasMore && !loading) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-indigo-600">
              Campus Flow / My Issues
            </p>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              My Issues
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Track the issues you have reported and their current progress.
            </p>
          </div>

          <button
            onClick={() => navigate("/student/report-issue")}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <Plus size={18} />
            Report Issue
          </button>
        </div>

        {/* Issue count */}
        {/* Issue Statistics */}
        {!loading && (
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Total Issues */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Total Issues
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-gray-900">
                    {totalIssueCnt}
                  </h2>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50">
                  <FileText size={24} className="text-indigo-600" />
                </div>
              </div>
              <p className="mt-3 text-xs text-gray-400">
                Issues created by you
              </p>
            </div>

            {/* Reported */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Reported</p>
                  <h2 className="mt-2 text-3xl font-bold text-blue-600">
                    {statusCnt?.reportedCnt ?? 0}
                  </h2>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                  <ClipboardList size={24} className="text-blue-600" />
                </div>
              </div>
              <p className="mt-3 text-xs text-gray-400">Awaiting review</p>
            </div>

            {/* In Progress */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    In Progress
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-indigo-600">
                    {statusCnt?.inProgressCnt ?? 0}
                  </h2>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50">
                  <Clock3 size={24} className="text-indigo-600" />
                </div>
              </div>
              <p className="mt-3 text-xs text-gray-400">
                Currently being addressed
              </p>
            </div>

            {/* Resolved */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Resolved</p>
                  <h2 className="mt-2 text-3xl font-bold text-green-600">
                    {statusCnt?.resolvedCnt ?? 0}
                  </h2>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50">
                  <CheckCircle2 size={24} className="text-green-600" />
                </div>
              </div>
              <p className="mt-3 text-xs text-gray-400">
                Successfully resolved
              </p>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && issues.length === 0 && (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3">
            <Loader2 className="animate-spin text-indigo-600" size={32} />
            <p className="text-sm text-gray-500">Fetching your issues...</p>
          </div>
        )}

        {/* Empty state */}
        {!loading && issues.length === 0 && (
          <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center shadow-sm">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
              <ClipboardList size={30} className="text-indigo-600" />
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              You haven't created any issues yet!
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
              If you notice any problem around your campus, report it here. You
              can track its progress and stay updated.
            </p>

            <button
              onClick={() => navigate("/student/report-issue")}
              className="mt-6 flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              <Plus size={18} />
              Report Your First Issue
            </button>
          </div>
        )}

        {/* Issues list */}
        {issues.length > 0 && (
          <div className="space-y-4">
            {issues.map((issue) => (
              <button
                key={issue._id}
                onClick={() => navigate(`/issue/${issue._id}`)}
                className="group w-full rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-sm transition hover:border-indigo-300 hover:shadow-md sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  {/* Issue details */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                        {formatLabel(issue.category)}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          statusStyles[issue.status] ||
                          "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {formatLabel(issue.status)}
                      </span>
                    </div>

                    <h2 className="text-lg font-semibold text-gray-900 transition group-hover:text-indigo-600 sm:text-xl">
                      {issue.title}
                    </h2>

                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                      {issue.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-500 sm:text-sm">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={15} className="text-indigo-500" />
                        {issue.location?.name || "Location unavailable"}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={15} className="text-indigo-500" />
                        {formatDate(issue.createdAt)}
                      </span>
                    </div>
                  </div>

                  {/* View details */}
                  <div className="flex cursor-pointer items-center justify-end gap-2 text-sm font-semibold text-indigo-600 sm:self-center">
                    View Details
                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Load more */}
        {hasMore && issues.length > 0 && (
          <div className="mt-8 flex flex-col items-center gap-2">
            <button
              onClick={handleLoadMore}
              disabled={loading}
              className="flex min-w-40 items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white px-6 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Loading...
                </>
              ) : (
                <>
                  Load More
                  <ArrowRight size={17} />
                </>
              )}
            </button>

            <p className="text-xs text-gray-400">
              Showing {issues.length} of {totalIssueCnt} issues
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
